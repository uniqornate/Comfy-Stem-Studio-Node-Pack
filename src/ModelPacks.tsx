import { useEffect, useRef, useState } from 'react';
import { Check, Download, LoaderCircle } from 'lucide-react';
import type { ModelPackState, Profile } from './types';

type Extra = 'sam-small' | 'sam-large' | 'guidesep' | 'music6' | 'deformer_m' | 'deformer_s' | 'brush-small' | 'brush-medium' | 'mmaudio';
type Status = { ready?: boolean; phase?: string; message?: string; detail?: string; percent?: number };
const extraModels: { id: Extra; name: string; note: string; size: string; license: string; url: string }[] = [
  { id: 'sam-small', name: 'SAM Audio Small TV', note: 'Targeted extraction · gated access', size: '~5 GB', license: 'SAM Audio license', url: 'https://github.com/facebookresearch/sam-audio/blob/main/LICENSE' },
  { id: 'sam-large', name: 'SAM Audio Large TV', note: 'Higher capacity · gated access', size: '~14 GB', license: 'SAM Audio license', url: 'https://github.com/facebookresearch/sam-audio/blob/main/LICENSE' },
  { id: 'guidesep', name: 'GuideSep', note: 'Reference-guided extraction', size: '~1 GB', license: 'MIT', url: 'https://huggingface.co/YutongCooper/GuideSep-v1' },
  { id: 'music6', name: 'HTDemucs 6-Stem', note: 'Six music channels', size: '55 MB', license: 'Model page', url: 'https://github.com/facebookresearch/demucs' },
  { id: 'deformer_m', name: 'DeFormer-M', note: '12 stereo music channels', size: '610 MB', license: 'CC BY-NC 4.0', url: 'https://huggingface.co/facebook/DeFormer' },
  { id: 'deformer_s', name: 'DeFormer-S', note: '12 stereo music channels', size: '184 MB', license: 'CC BY-NC 4.0', url: 'https://huggingface.co/facebook/DeFormer' },
  { id: 'brush-small', name: 'Stable Audio 3 Small', note: 'Sound generation brush', size: '~3.5 GB', license: 'Model page and license', url: 'https://huggingface.co/Comfy-Org/stable-audio-3' },
  { id: 'brush-medium', name: 'Stable Audio 3 Medium', note: 'Longer sound generation brush', size: '~10.4 GB', license: 'Model page and license', url: 'https://huggingface.co/Comfy-Org/stable-audio-3' },
  { id: 'mmaudio', name: 'MMAudio', note: 'Video-guided generation · installs a custom node and Python dependencies', size: '~5.6 GB', license: 'CC BY-NC 4.0 weights', url: 'https://github.com/hkchengrex/MMAudio' },
];
const working = (phase?: string) => !!phase && !['idle', 'complete', 'failed', 'cancelled'].includes(phase);
const size = (bytes: number) => bytes >= 1e9 ? `${(bytes / 1e9).toFixed(1)} GB` : `${Math.round(bytes / 1e6)} MB`;
const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// All NodePack model installers are run in sequence; each existing verified file is reused by its installer.
export function ModelPacks({ profile, onChange, onState, onBusyChange }: { profile: Profile; onChange?: () => void; onState?: (state: ModelPackState) => void; onBusyChange?: (busy: boolean) => void }) {
  const [packs, setPacks] = useState<ModelPackState | null>(null);
  const [extras, setExtras] = useState<Partial<Record<Extra, Status>>>({});
  const [selected, setSelected] = useState<string[]>([]);
  const [token, setToken] = useState('');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const cancelled = useRef(false), selectionMade = useRef(false), mounted = useRef(true), active = useRef<string | null>(null), refreshing = useRef(false);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  useEffect(() => { onBusyChange?.(busy); }, [busy]);

  async function readPacks() {
    const value = await window.desktop!.modelsStatus!();
    if (mounted.current) {
      setPacks(value); onState?.(value);
      if (!selectionMade.current) { setSelected(value.packs.filter(pack => !pack.ready).map(pack => pack.id)); selectionMade.current = true; }
    }
    return value;
  }
  async function readExtra(id: Extra): Promise<Status> {
    const api = window.desktop!;
    const value = id === 'sam-small' || id === 'sam-large' ? await api.samStatus(profile, id === 'sam-small' ? 'small-tv' : 'large-tv')
      : id === 'guidesep' ? await api.guidesepStatus(profile) : id === 'music6' || id === 'deformer_m' || id === 'deformer_s' ? await api.musicStatus(profile, id)
      : id === 'mmaudio' ? await api.mmaudioStatus(profile) : await api.brushStatus(profile, id === 'brush-small' ? 'small' : 'medium');
    if (mounted.current) setExtras(previous => ({ ...previous, [id]: value }));
    return value;
  }
  async function refresh() {
    if (refreshing.current) return;
    refreshing.current = true;
    try {
      try { await readPacks(); } catch (cause) { if (mounted.current) setError(String(cause)); }
      await Promise.allSettled(extraModels.map(item => readExtra(item.id)));
    } finally { refreshing.current = false; }
  }
  useEffect(() => {
    let active = true;
    const load = () => { if (active && !busy) void refresh(); };
    load(); const timer = setInterval(load, 15000);
    return () => { active = false; clearInterval(timer); };
  }, [busy, profile.comfyUrl, profile.installation]);

  const ready = (id: string) => !!(packs?.packs.find(pack => pack.id === id)?.ready || extras[id as Extra]?.ready);
  function toggle(id: string) { selectionMade.current = true; setConsent(false); setSelected(previous => previous.includes(id) ? previous.filter(value => value !== id) : [...previous, id]); }
  async function untilDone(read: () => Promise<Status>, name: string) {
    for (;;) {
      if (cancelled.current) throw Error('Preparation cancelled. Completed files and resumable downloads remain available.');
      await pause(1000);
      const state = await read();
      if (mounted.current) setProgress(`${name}: ${state.message || state.phase || 'Preparing'}${state.detail ? ` · ${state.detail}` : ''}`);
      if (state.phase === 'failed') throw Error(state.message || `${name} failed.`);
      if (state.phase === 'cancelled') throw Error(`${name} cancelled.`);
      if (state.phase === 'complete') return;
    }
  }
  async function prepareExtra(id: Extra, secret: string) {
    const api = window.desktop!;
    active.current = id;
    if (id.startsWith('sam-')) await api.prepareSAM(profile, secret, id === 'sam-large' ? 'large-tv' : 'small-tv');
    else if (id === 'guidesep') await api.prepareGuideSep(profile);
    else if (id === 'music6' || id === 'deformer_m' || id === 'deformer_s') await api.prepareMusic(profile, id);
    else if (id === 'mmaudio') await api.prepareMMAudio(profile);
    else await api.prepareBrush(profile, id === 'brush-small' ? 'small' : 'medium');
    await untilDone(() => readExtra(id), extraModels.find(item => item.id === id)!.name);
  }
  async function prepareSelected() {
    const pending = selected.filter(id => !ready(id));
    if (!pending.length || !consent || busy) return;
    const secret = token.trim();
    if (pending.some(id => id.startsWith('sam-')) && !/^hf_[A-Za-z0-9]{10,250}$/.test(secret)) { setError('Enter an hf_ read token with access to SAM Audio and PE-AV.'); return; }
    setBusy(true); setError(''); setProgress('Preparing selected models'); cancelled.current = false;
    try {
      const core = pending.filter(id => packs?.packs.some(pack => pack.id === id));
      if (core.length) {
        active.current = 'packs';
        await window.desktop!.prepareModels!(core);
        await untilDone(async () => { const value = await readPacks(); return value; }, 'Separator models');
        onChange?.();
      }
      for (const item of extraModels) {
        if (!pending.includes(item.id)) continue;
        if (cancelled.current) break;
        setProgress(`Preparing ${item.name}`);
        await prepareExtra(item.id, secret);
        onChange?.();
      }
      if (!cancelled.current) setProgress('Selected models prepared. Check availability before processing.');
      await refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : String(cause)); }
    finally { active.current = null; setToken(''); setBusy(false); }
  }
  async function cancel() {
    cancelled.current = true;
    const api = window.desktop!;
    if (active.current === 'packs' || working(packs?.phase)) await api.cancelModels?.();
    for (const item of extraModels) if (active.current === item.id || working(extras[item.id]?.phase)) {
      if (item.id.startsWith('sam-')) await api.cancelSAM();
      else if (item.id === 'guidesep') await api.cancelGuideSep();
      else if (item.id === 'music6' || item.id === 'deformer_m' || item.id === 'deformer_s') await api.cancelMusic(item.id);
      else if (item.id === 'mmaudio') await api.cancelMMAudio();
      else await api.cancelBrush(item.id === 'brush-small' ? 'small' : 'medium');
    }
  }
  const pending = selected.filter(id => !ready(id));
  const needsToken = pending.some(id => id.startsWith('sam-'));
  const serverBusy = working(packs?.phase) || extraModels.some(item => working(extras[item.id]?.phase));
  const percent = active.current === 'packs' ? packs?.percent : active.current ? extras[active.current as Extra]?.percent : working(packs?.phase) ? packs?.percent : extraModels.map(item => extras[item.id]).find(item => working(item?.phase))?.percent;
  return <section className="pack-list model-setup" aria-label="Model installation">
    <header><strong>Models</strong><small>Select once. Downloads run in order; existing valid files are reused.</small></header>
    <ul>{packs?.packs.map(pack => <li key={pack.id} className={pack.ready ? 'is-ready' : ''}>
      <label className="pack-choice"><input type="checkbox" checked={pack.ready || selected.includes(pack.id)} disabled={busy || pack.ready} onChange={() => toggle(pack.id)}/><span className="pack-name"><b>{pack.name}</b><small>{pack.license}</small></span></label>
      <span className="pack-size">{size(pack.size)}</span><span className="pack-state">{pack.ready ? <em><Check size={12}/> Ready</em> : 'Download'}</span>
    </li>)}{extraModels.map(item => <li key={item.id} className={extras[item.id]?.ready ? 'is-ready' : ''}>
      <label className="pack-choice"><input type="checkbox" checked={!!extras[item.id]?.ready || selected.includes(item.id)} disabled={busy || !!extras[item.id]?.ready} onChange={() => toggle(item.id)}/><span className="pack-name"><b>{item.name}</b><small>{item.note} · <a href={item.url} target="_blank" rel="noreferrer" onClick={event => event.stopPropagation()}>{item.license}</a></small></span></label>
      <span className="pack-size">{item.size}</span><span className="pack-state">{extras[item.id]?.ready ? <em><Check size={12}/> Ready</em> : working(extras[item.id]?.phase) ? 'Preparing' : 'Optional'}</span>
    </li>)}</ul>
    {needsToken && <label className="pack-token">Hugging Face read token<input type="password" autoComplete="off" spellCheck={false} placeholder="hf_…" value={token} disabled={busy} onChange={event => setToken(event.target.value)}/><small>Approve <a href="https://huggingface.co/facebook/sam-audio-small-tv" target="_blank" rel="noreferrer">SAM Audio</a> and <a href="https://huggingface.co/facebook/pe-av-large" target="_blank" rel="noreferrer">PE-AV</a> access first. The token is used only during preparation and is not saved.</small></label>}
    {!!pending.length && <label className="pack-consent"><input type="checkbox" checked={consent} disabled={busy} onChange={event => setConsent(event.target.checked)}/> I approve the selected downloads and accept their linked model licenses.</label>}
    <div className="pack-actions"><button className="primary-button" disabled={busy || serverBusy || !consent || !pending.length || (needsToken && !/^hf_[A-Za-z0-9]{10,250}$/.test(token.trim()))} onClick={() => void prepareSelected()}>{busy || serverBusy ? <LoaderCircle size={13} className="spin"/> : <Download size={13}/>} Prepare {pending.length ? `${pending.length} selected` : 'models'}</button>{(busy || serverBusy) && <button className="quiet-button" onClick={() => void cancel()}>Cancel</button>}</div>
    {(progress || serverBusy) && <div className="pack-status" role="status">{(busy || serverBusy) && <LoaderCircle size={12} className="spin"/>}<span>{progress || packs?.message || extraModels.map(item => extras[item.id]?.message).find(Boolean)}</span></div>}
    {(busy || serverBusy) && typeof percent === 'number' && percent >= 0 && <progress className="pack-progress" max="100" value={Math.min(100, percent)} aria-label="Current model download progress"/>}
    {error && <p className="settings-note error-text" role="alert">{error}</p>}
  </section>;
}
