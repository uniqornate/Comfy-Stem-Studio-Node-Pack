# Stem Studio Node Pack - Shared Handoff

> Protocol: `docs/HANDOFF_PROTOCOL.md`

## CONTROL BLOCK

### Active work

| Work | Status | Owner | Scope | Next |
|---|---|---|---|---|
| W-20261221-01 | WAITING_USER | Codex | v0.13.42 DeFormer M/S music separation passed offline checks. | Verify a 12-track split after updating and restarting ComfyUI. |
| W-20261219-03 | WAITING_USER | Codex | v0.13.41 builds, MCP tools and Dialogue Repair shortcut. | Check a local end-to-end job after updating ComfyUI. |
| W-20261219-02 | WAITING_USER | Codex | Dialogue Repair, per-mode downloads and A/B listening. | Verify interaction and H3 after restarting ComfyUI. |
| W-20261219-01 | WAITING_USER | Codex | Joined long video-guided MMAudio Brush regions with bounded windows and adaptive fades. | Check one long Brush take in the UI after a ComfyUI restart. |
| W-20261104-01 | WAITING_USER | Codex | Unified NodePack model setup, missing-model gating and alternate source retry; updated installed custom node in place. | User restarts ComfyUI and checks setup selection, Hugging Face token entry, downloads, and BandIt/MRX buttons. |
| W-20261103-14 | WAITING_USER | Codex | Reinstalled current NodePack 0.13.40 in ComfyUI with active model folders emptied; preserved old installation, weights and session records in place or backups. | User starts ComfyUI and checks model download and readiness in NodePack; desktop setup follows after feedback. |
| W-20261103-13 | WAITING_USER | Codex | Mirrored quick Arrange/normal view transition, rebuilt bundled app and published current NodePack source. | User checks view transitions and latest controls after updating the installed NodePack. |
| W-20261031-12 | WAITING_USER | Codex | Mirrored group bus controls and horizontal master fader with project state, preview/export mix resolution and rebuilt app assets; installed copy untouched. | User checks after a chosen NodePack update. |
| W-20261031-11 | WAITING_USER | Codex | Mirrored compact Projects header actions and rebuilt bundled app assets; installed ComfyUI copy untouched. | User checks the header after a chosen NodePack update. |
| W-20261031-10 | WAITING_USER | Codex | Mirrored project list video/audio previews, active yellow highlighting and wrapped tooltips; rebuilt bundled app assets, installed copy untouched. | User checks after a chosen NodePack update. |
| W-20261031-09 | WAITING_USER | Codex | Mirrored floating-preview Fullscreen/Exit fullscreen context actions and rebuilt NodePack web assets; installed copy untouched. | User checks after a chosen NodePack update. |
| W-20261031-08 | WAITING_USER | Codex | Mirrored non-passive Alt+wheel zoom scroll suppression and searchable Help with corrected shortcuts; rebuilt bundled app assets. | User checks after a chosen NodePack update. |
| W-20261031-07 | WAITING_USER | Codex | Mirrored Alt+wheel cursor-anchored zoom and waveform-following ghost shade at 75% of prior maximum; rebuilt NodePack web assets. | User checks after a chosen NodePack update. |
| W-20261031-06 | WAITING_USER | Codex | Mirrored opacity-proportional four-edge ghost clip fade and equal expanded-layout outer gaps; rebuilt NodePack web assets. | User checks the updated NodePack UI after a chosen install. |
| W-20261031-05 | WAITING_USER | Codex | Mirrored timeline split, overwrite move/paste, drag throttling and ghost contrast; rebuilt NodePack web assets, installed copy untouched. | User checks editing after a chosen NodePack update. |
| W-20261031-04 | WAITING_USER | Codex | NodePack source 0.13.40 mirrors nonoverlapping draggable SAM span cards; built app assets updated, installed ComfyUI copy untouched. | User checks the updated source build when they choose to install it in ComfyUI. |
| W-20261031-03 | WAITING_USER | Codex | 0.13.39 mirrors GuideSep reference audition and compact SAM guidance with two video-frame span previews. | User installs the updated NodePack and checks the modal with their media in ComfyUI. |
| W-20261030-02 | WAITING_USER | Codex | Clarify ComfyUI navigation entry and add user-provided screenshot to README. | User checks the published README and navigation entry in their ComfyUI layout. |
| W-20261030-01 | WAITING_USER | Codex | Publish NodePack 0.13.38 and document long-media and project features. | User verifies the GitHub version and performs live ComfyUI acceptance. |
| W-20261027-09 | WAITING_USER | Codex | 0.13.38: audio-only preparation, bounded media transfer and sequential source-time audio sections, mirrored with desktop 0.12.45. | User restarts ComfyUI and checks long-source separation in the browser node pack. |
| W-20261025-08 | WAITING_USER | Codex | 0.13.37: stable Shift multi-channel selection on pointer press; mirrored with desktop 0.12.44. | User checks repeated Shift-clicks on channel headers in the running node pack. |
| W-20261025-07 | WAITING_USER | Codex | 0.13.36 compact Projects dialog, active highlight and project-record deletion, mirrored with desktop 0.12.43. | User checks modal layout and deletes a disposable project in the running app. |
| W-20261025-06 | WAITING_USER | Codex | 0.13.35: shared undo/redo across channel, edit and group changes; Ctrl+G group toggle; original-audio fallback. Mirrored with desktop 0.12.42. | User checks parent deletion undo/redo, grouping and empty-timeline playback in the running app. |
| W-20261024-05 | WAITING_USER | Codex | 0.13.34: plain click clears the selected range, channel delete count is a trash badge; mirrored with desktop 0.12.41. | User checks range clearing and badge in the running UI. |
| W-20261024-04 | WAITING_USER | Codex | 0.13.33: icon-only unmute warning, selection count only, momentary modifier rings and live function tooltips; mirrored with StemStudio desktop 0.12.40. | User checks toolbar and Alt/Ctrl press/release, stationary-hover tooltip and focus-loss reset. |
| W-20261023-03 | WAITING_USER | Claude | 0.13.3: the Stem Studio sidebar tab opens the app in its own browser tab automatically (no overlay, no header bar). | User clicks the sidebar tab and checks the tab opens, and that a blocked pop-up leaves a working button. |
| W-20261022-02 | WAITING_USER | Claude | 0.13.2: Help panel (coloured shortcut groups, Models page with measured peak VRAM/RAM/CPU), channel rename (double-click or Ctrl+R), brush icon on painted channels, new tile icons; same changes as the desktop repository 0.12.11. | User tests in ComfyUI. |
| W-20261022-01 | WAITING_USER | Claude | Repository created from the node pack mode of the desktop repository (0.13.1): Stem Studio UI inside ComfyUI, browser Desktop adapter, Python preparation routes, brush models, six-stem music, MMAudio, batch, mix export. | User restarts ComfyUI with the pack installed, opens the Stem Studio tab and reports what breaks. |

### Next actions

1. User restarts ComfyUI and checks the unified NodePack model setup, selected downloads and model buttons. Handle desktop setup after that feedback.

## CHRONOLOGICAL LOG

### W-20261221-01: DeFormer music separation

Codex / GPT-6, OpenAI, Codex desktop, 2026-12-21T01:49:48+03:00

- Added the 12-Stem music option with independent M and S downloads, license notice, checkpoint validation, project selection, batch output and MCP support in v0.13.42 source.
- Offline build and tests passed (170 Node, 69 Python, 6 MCP). Synthetic inputs cover windowing, duration, output mapping and error paths. No live playback, model inference or installer release.
- Artifacts include src/MusicPanel.tsx, comfy_nodes/StemStudio/deformer_nodes.py, comfy_nodes/StemStudio/vendor_extra/deformer/, comfy_nodes/StemStudio/stem_studio_mcp.py, docs/MODELS.md, test/deformer_test.py, src/shared/music.mjs, setup/extra-models.json, comfy_nodes/StemStudio/app/.
- Next action for the user after updating and restarting ComfyUI is to verify a 12-track split on a music clip.

### W-20261219-03: Local MCP and Dialogue Repair discovery

Codex / GPT-6, OpenAI, Codex desktop, 2026-12-19T03:42:42+03:00

- Prepared v0.13.41 with 13 local MCP tools in comfy_nodes/StemStudio/stem_studio_mcp.py, client examples in docs/MCP.md and a Dialogue Repair entry with a New badge in src/main.tsx and src/dialogue-repair.css. Includes the preceding repair and long Brush work.
- Offline build and 167 JavaScript, 76 Python and 6 MCP tests passed. test/mcp_offline.py uses a real stdio client and a mock ComfyUI transport. Rebuilt the browser entry point and hashed assets under comfy_nodes/StemStudio/app. Version metadata agrees with pyproject.toml.
- Next: confirm a local repair, collection and video export from an MCP client, then compare both takes in the UI. No live UI, GPU job or third-party client was exercised for this release.

### W-20261219-02: Dialogue Repair

Codex / GPT-6, OpenAI, Codex desktop, 2026-12-19T03:06:33+03:00

- Added source and channel repair, per-mode downloads, original and repaired takes, and A/B switching in src/DialogueRepair.tsx, src/dialogue-repair.mjs, src/main.tsx and src/StemTimeline.tsx. Backend files include comfy_nodes/StemStudio/dialogue_repair.py, repair_models.py and repair_worker.py. See docs/MODELS.md.
- Source build and 167 JS and 76 Python tests passed, including test/dialogue-repair.test.mjs and test/dialogue_repair_test.py. Offline checks with local weights covered Restore on 30.19 s of audio and Preserve on a 4 s selection. The NodePack web build was copied to the local custom node. No packaging or push.
- Next: restart ComfyUI, check downloads and A/B playback in both interfaces and test the experimental H3 graph with a short line. No live UI or integrated H3 run yet.

### W-20261219-01: Long MMAudio video selections

Codex / GPT-6, OpenAI, Codex desktop, 2026-12-19T02:08:37+03:00

- Routed video-guided Brush regions over 12 s to a sequential sampler in comfy_nodes/StemStudio/long_mmaudio.py, registered in comfy_nodes/StemStudio/__init__.py. Kept short and text-only behavior. A single restored result goes to the timeline. No package or publication.
- NodePack source build and 162 JS tests passed. The installed local copy received the rebuilt entry point and JS. Three numerical tests in test/long_mmaudio_test.py passed. The shared sampler ran locally with the installed weights on a 30.187 s clip. Five windows made one 1,331,232-sample output at 44.1 kHz. UI playback and subjective continuity have not been checked.
- Next: after restarting ComfyUI, check a long selection in Brush with video guidance, its start offset, and the joins by ear.

### W-20261104-01: Unified NodePack model setup

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-11-04T00:00:20+03:00 | Work: W-20261104-01

  Trigger: User reported that NodePack setup only offered individual downloads, lacked the Hugging Face token field, and BandIt/MRX selections did not lead to a usable action while weights were missing.
  Change: Replaced the per-pack buttons with one selectable list of the four separator packs plus SAM Small/Large, GuideSep, HTDemucs, Stable Audio 3 Small/Medium and MMAudio. A single action queues chosen preparations sequentially with per-model progress, cancellation and an unsaved Hugging Face read token for SAM. Missing model tiles open setup and separator execution is gated by model status. ComfyUI's separator model choices now require complete files, including SFC. The core downloader tries pinned fallback URLs after source HTTP/network failures. Rebuilt app assets and copied changed source, Python and assets into the installed NodePack while ComfyUI was running; Python changes require a restart. Model backup and project/session directories were not changed. No package or push was made.
  Validation: TypeScript/Vite build passed; 161 JavaScript tests and 57 Python tests passed. Installed changed files and referenced assets match source hashes; active audio_separation and mmaudio model folders remain empty. No live UI, download or media test was run.
  Artifacts: src/ModelPacks.tsx, src/main.tsx, src/styles.css, src/types.ts, comfy_nodes/StemStudio/extra_nodes.py, comfy_nodes/StemStudio/prepare.py, comfy_nodes/StemStudio/app, test/model_paths_test.py, test/web_routes_test.py, docs/HANDOFF.md; installed ComfyUI/custom_nodes/Comfy-Stem-Studio-Node-Pack.
  Next: User restarts ComfyUI, selects models in NodePack setup, tests downloads and BandIt/MRX interactions, then reports results before desktop setup.

### W-20261103-14: Fresh NodePack model preparation test setup

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-11-03T22:32:55+03:00 | Work: W-20261103-14

  Trigger: User requested a clean model installation test in NodePack first, preserving sessions, then desktop. No packaging or push.
  Change: Moved the prior modified 0.13.32 installed copy to `_stemstudio-nodepack-backup-20261103` and installed a clean clone of current main 0.13.40 at commit `56d5da159da24b920091f1c8aaba364f2ad428bb`. GitHub clone failed due DNS, so the clone came from the clean local repository whose HEAD was verified against GitHub main earlier in this turn. Moved all Stem Studio audio-separation and MMAudio model files out of active ComfyUI model paths to `_stemstudio-models-backup-20261103`, leaving both active folders empty. Permanent deletion was rejected by automatic approval review. Session and project directories were untouched.
  Validation: Installed git HEAD and clean working tree checked; bundled app index exists; active model folders have zero children; user/default/stemstudio has three project files, input/StemStudio has 34 directories and output/StemStudio has 39. ComfyUI port 8188 was not listening. No live ComfyUI or media test was run.
  Artifacts: docs/HANDOFF.md; installed `ComfyUI/custom_nodes/Comfy-Stem-Studio-Node-Pack`; portable-root backup folders `_stemstudio-nodepack-backup-20261103` and `_stemstudio-models-backup-20261103`.
  Next: User starts ComfyUI and tests NodePack model download and readiness, then reports results before desktop setup.

### W-20261103-13: Mirrored Arrange view transition and publication

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-11-03T18:44:43+03:00 | Work: W-20261103-13

  Trigger: User requested the latest desktop and NodePack repositories be pushed after a quick, restrained Arrange view transition.
  Change: Mirrored the desktop 260 ms three-row transition, short panel fade, collapsed-control inert state and reduced-motion behavior. Rebuilt committed browser assets. Existing installed ComfyUI copy was not changed.
  Validation: TypeScript/Vite build and 161 JS tests passed; origin/main was even with local main before publication. No browser, media playback or ComfyUI inference was run.
  Artifacts: src/main.tsx, src/styles.css, comfy_nodes/StemStudio/app, docs/HANDOFF.md; earlier pending source and tests included in the same publication.
  Next: User updates the installed NodePack when ready and verifies both view directions with real media.

### W-20261031-12: Mirrored group buses and master fader

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-31T19:32:50+03:00 | Work: W-20261031-12

  Trigger: User requested M/S, level and pan for group rows plus a horizontal master volume control.
  Change: Mirrored group bus mix resolution, compact group controls, CSS fader and timeline persistence from desktop. Rebuilt bundled NodePack app assets; installed ComfyUI copy was untouched.
  Validation: TypeScript/Vite build and git diff --check passed; 59 targeted synthetic tests passed. No browser, playback or ComfyUI live test performed.
  Artifacts: src/StemTimeline.tsx, src/MasterFader.tsx, src/group-mix.mjs, src/group-mix.d.mts, src/media-transport.mjs, src/media-transport.d.mts, src/types.ts, src/styles.css, test/group-mix.test.mjs, test/media-transport.test.mjs, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks group controls and master fader after choosing to update NodePack.

### W-20261031-11: Mirrored Projects header actions

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-31T18:50:32+03:00 | Work: W-20261031-11

  Trigger: User requested the five Projects action buttons beside the modal heading.
  Change: Mirrored the desktop action relocation and compact header spacing; rebuilt bundled NodePack app assets. Installed ComfyUI copy was untouched.
  Validation: NodePack TypeScript/Vite build and git diff --check passed. No browser or ComfyUI live test performed.
  Artifacts: src/main.tsx, src/styles.css, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks the Projects header after choosing to update NodePack.

### W-20261031-10: Mirrored project list previews

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-31T18:45:46+03:00 | Work: W-20261031-10

  Trigger: User requested video previews, audio symbols, active highlighting and nonoverflowing project path tooltips.
  Change: Recent-project records expose source type and a ComfyUI view URL for video rows. Mirrored lazy paused video frames, music symbols, stronger active highlighting and wrapping tooltips. Rebuilt NodePack app assets. Installed ComfyUI copy and installer were not changed.
  Validation: NodePack TypeScript/Vite build, git diff --check and 28 synthetic web-desktop tests passed. No browser, playback or ComfyUI live test performed.
  Artifacts: src/web-desktop.mjs, src/ProjectPreview.tsx, src/main.tsx, src/types.ts, src/styles.css, test/web-desktop.test.mjs, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks project rows and long-path hover after choosing to update NodePack.

### W-20261031-09: Mirrored floating preview fullscreen

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-31T18:06:28+03:00 | Work: W-20261031-09

  Trigger: User requested Fullscreen in the floating preview context menu.
  Change: Mirrored native fullscreen/exit actions, fullscreen preview sizing and contain fit, and arrangement-exit cleanup. Rebuilt NodePack app assets. Installed ComfyUI copy and installer were not changed.
  Validation: NodePack TypeScript/Vite build and git diff --check passed after the final change. No browser, playback or ComfyUI live test performed.
  Artifacts: src/main.tsx, src/styles.css, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks fullscreen entry and exit after choosing to update NodePack.

### W-20261031-08: Mirrored wheel scroll suppression and searchable Help

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-31T17:43:07+03:00 | Work: W-20261031-08

  Trigger: User requested Alt+wheel zoom without page scrolling, updated shortcut guidance and Help search.
  Change: Mirrored a native non-passive timeline wheel listener, searchable Shortcuts/Models Help and corrected shortcut rows from desktop source. Rebuilt NodePack app assets. Installed ComfyUI copy and installer were not changed.
  Validation: NodePack TypeScript/Vite build and git diff --check passed. No browser, playback or ComfyUI live test performed.
  Artifacts: src/StemTimeline.tsx, src/ShortcutsPanel.tsx, src/shortcuts.mjs, src/styles.css, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks Alt+wheel and Help search after choosing to update NodePack.

### W-20261031-07: Mirrored wheel zoom and waveform shade

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-31T17:35:45+03:00 | Work: W-20261031-07

  Trigger: User requested Alt+wheel timeline zoom and a lighter ghost clip background following waveform height.
  Change: Mirrored cursor-anchored 1x to 8x wheel zoom and a waveform envelope shade with four-edge fading and maximum center alpha 0.25875. Rebuilt NodePack web assets. Installed ComfyUI copy and installer were not changed.
  Validation: TypeScript/Vite build and git diff --check passed. No browser, playback, ComfyUI job or user-media test performed.
  Artifacts: src/StemTimeline.tsx, src/styles.css, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks the wheel and shade in a NodePack instance updated from this source when ready.

### W-20261031-06: Mirrored ghost shade and layout spacing

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-31T17:21:11+03:00 | Work: W-20261031-06

  Trigger: User requested zero clip shade at zero video opacity, half maximum shade, four-edge fading, and equal outer gaps in expanded Arrangement view.
  Change: Mirrored the opacity-linked radial clip fill and single-row expanded timeline layout from desktop source. Rebuilt NodePack web assets. Installed ComfyUI copy and installer were not changed.
  Validation: TypeScript/Vite build and git diff --check passed. No browser, playback, ComfyUI job or user-media test performed.
  Artifacts: src/StemTimeline.tsx, src/styles.css, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks ghost opacity and spacing in a NodePack instance updated from this source when ready.

### W-20261031-05: Mirrored timeline overwrite editing

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-31T17:12:38+03:00 | Work: W-20261031-05

  Trigger: User reported split scope, clip overlap, trim lag and weak ghost-preview waveform contrast in Stem Studio.
  Change: Mirrored desktop selected-channel Ctrl+B, quiet copy, overwrite move/paste with retained fragments, frame-limited drag, and opacity-linked waveform contrast. Rebuilt NodePack web assets. Installed ComfyUI copy and installer were not changed.
  Validation: TypeScript/Vite build and focused clip-edit tests passed. No browser, ComfyUI job, playback or user-media test performed.
  Artifacts: src/StemTimeline.tsx, src/clip-edits.mjs, src/styles.css, test/clip-edits.test.mjs, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks timeline behavior in a NodePack instance updated from this source when ready.

### W-20261031-04: Draggable nonoverlapping SAM preview cards

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-31T15:49:03+03:00 | Work: W-20261031-04

  Trigger: User requested a stable gap when SAM sound-example preview cards approach and direct card dragging; packaging was postponed.
  Change: Mirrored desktop range-card placement and pointer interactions, including the audio-versus-visual guidance tooltips. Updated NodePack version metadata to 0.13.40 and rebuilt web app assets. Installed ComfyUI files were not changed.
  Validation: Three focused layout checks passed; TypeScript/Vite build and git diff --check passed. No browser, ComfyUI job, playback, UI automation or user-media test was performed.
  Artifacts: src/RangeBar.tsx, src/range-preview-layout.mjs, src/range-preview-layout.d.mts, src/SAMGuidanceEditor.tsx, src/styles.css, test/range-preview-layout.test.mjs, comfy_nodes/StemStudio/app, package.json, package-lock.json, pyproject.toml, docs/HANDOFF.md.
  Next: User checks card spacing and dragging in a NodePack instance updated from this source when ready.

### W-20261031-03: Mirrored GuideSep and SAM modal controls

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-31T15:41:41+03:00 | Work: W-20261031-03

  Trigger: User requested GuideSep reference playback, one-click SAM visual guidance and frame previews on the sound-example range.
  Change: Mirrored desktop ReferencePlayer, GuideSepPanel, RangeBar, SAMGuidanceEditor and DetailPicker changes; the source-audio guard prevents Visual target on audio-only input. Updated NodePack version metadata to 0.13.39 and rebuilt the committed web app assets.
  Validation: TypeScript/Vite build and git diff --check passed. No browser or ComfyUI live test, audio playback or inference was performed.
  Limits: The installed ComfyUI custom node remains an older 0.13.32 copy and was not overwritten while ComfyUI may be in use. Frame cards depend on browser support for the chosen source-video codec.
  Artifacts: src/ReferencePlayer.tsx, src/GuideSepPanel.tsx, src/RangeBar.tsx, src/SAMGuidanceEditor.tsx, src/DetailPicker.tsx, src/main.tsx, src/styles.css, comfy_nodes/StemStudio/app, package.json, package-lock.json, pyproject.toml, docs/HANDOFF.md.
  Next: User installs the updated NodePack and tests the modal interactions in their ComfyUI instance.

### W-20261030-02: Document the navigation icon

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-30T21:38:31+03:00 | Work: W-20261030-02

  Trigger: User asked whether the NodePack README identifies the three-line navigation icon and requested the supplied screenshot be included.
  Change: The install steps now identify the Stem Studio slider icon and tooltip, note that ComfyUI navigation can be left, top or bottom, and show the user's supplied screenshot.
  Validation: Confirmed the screenshot file is present and README image path resolves; git diff --check passed. No live ComfyUI test was run.
  Artifacts: README.md, docs/images/stem-studio-navigation.png, docs/HANDOFF.md.
  Next: User checks the published instructions against their ComfyUI layout.

### W-20261030-01: Publish NodePack 0.13.38

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-30T18:56:44+03:00 | Work: W-20261030-01

  Trigger: User requested an urgent push of the latest NodePack and README feature review.
  Change: Updated README with audio-first long-video processing, progressive sections and project resume. Published the existing 0.13.38 source and built app assets, which include previous mirrored changes.
  Validation: 151 offline JavaScript tests passed, TypeScript/Vite build passed and git diff --check passed. No live ComfyUI job or media test was run.
  Artifacts: README.md, package.json, package-lock.json, pyproject.toml, src/, comfy_nodes/StemStudio/, test/, docs/HANDOFF.md.
  Next: User verifies the published NodePack with real media in ComfyUI.

### W-20261027-09: Audio-first long-media processing

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-27T02:37:37+03:00 | Work: W-20261027-09
  Trigger: User approved audio-only transfer and requested a section fallback for extracted audio above the upload cap.
  Change: Large source video enters ComfyUI input in 8 MiB requests. The first audio stream is remuxed without re-encoding to a native input file. Audio under 96 MiB is processed once; larger audio runs sequential bounded intervals through StemStudioLoadAudioRange. Results become timeline channels at their original time as each interval finishes. Project reload retains interval metadata and preview only keeps nearby buffers. The installed local node pack was updated without restarting ComfyUI.
  Mirroring: Desktop 0.12.45 performs the equivalent preparation, SDK submission and native range processing.
  Validation: 151 offline JavaScript tests passed, including large-video transfer, multi-section outputs, project reload and shifted playback. TypeScript/Vite build and Python syntax checks passed. No live ComfyUI job, video playback or user-media processing was performed.
  Artifacts: comfy_nodes/StemStudio/audio_prepare.py, comfy_nodes/StemStudio/media_transfer.py, comfy_nodes/StemStudio/detail_nodes.py, src/web-desktop.mjs, src/graphs.mjs, src/StemTimeline.tsx, src/media-transport.mjs, src/mixdown.mjs, test/web-desktop.test.mjs, docs/HANDOFF.md.
  Next: User restarts ComfyUI and tests the 293 MiB source, then an audio track above 96 MiB.

### W-20261025-08: Stable Shift channel selection

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop

  Time: 2026-10-25T15:18:56+03:00 | Work: W-20261025-08

  Trigger: User reports intermittent Shift multi-channel selection.
  Change: Channel headers now read modifiers on pointer press instead of click completion. Shift range selection keeps its anchor through repeated picks and falls back to a visible selected channel when a group hides the old anchor. Clicking an already selected channel retains it as a usable anchor; blank-space clearing remains available. Ctrl toggling and Ctrl+Shift additive range selection are retained. Waveform Shift still selects a time range.
  Mirroring: Shared timeline and selection helper match in desktop and node pack; node pack app assets rebuilt.
  Validation: Offline JS tests passed: desktop 218, node pack 147, including repeated Shift and anchor cases. TypeScript/Vite builds passed in both repositories. Git diff --check passed. No live UI, media or ComfyUI test performed; user owns acceptance.
  Artifacts: src/StemTimeline.tsx, src/channel-selection.mjs, src/channel-selection.d.mts, test/channel-selection.test.mjs, package.json, package-lock.json, pyproject.toml, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks Shift selection from a new and an already selected channel, including successive range changes, in both surfaces.

### W-20261025-07: Compact project browser and guarded deletion

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop
  Time: 2026-10-25T14:09:35+03:00 | Work: W-20261025-07
  Trigger: User asks for a compact Projects modal, highlighting the open workflow, and a trash action at the end of every row.
  Change: Projects modal now has a compact header, current-project editor, action bank and one-line workflow rows. Long file paths moved to title hover. The current row has a lime rail and OPEN marker. Each row has a separate trash button and in-modal confirmation. Deletion removes only the chosen project record; media is kept. Deleting the active project opens an empty replacement. The selected project is checked against ComfyUI's project list before DELETE userdata is sent.
  Mirroring: UI and styles updated in desktop and node pack; node-specific project APIs remain separate.
  Validation: Offline JS tests passed: desktop 214, node pack 143, including both deletion paths. TypeScript/Vite builds passed in both repositories. Generated app assets rebuilt. No live UI, media playback or ComfyUI run performed. Existing desktop release EXEs remain older; no new installer was packaged.
  Artifacts: src/main.tsx, src/styles.css, src/web-desktop.mjs, test/web-desktop.test.mjs, package.json, package-lock.json, pyproject.toml, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks the modal, open-row marker and deletion of a disposable project in both running surfaces.

### W-20261025-06: Unified workspace undo, group toggle and original audio fallback

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop
  Time: 2026-10-25T14:03:54+03:00 | Work: W-20261025-06
  Trigger: User reports undo/redo fails after deleting extracted parents, requests Ctrl+G/context ungroup and multi-channel grouping, and reports processed audio with no visible channels.
  Change: History now lives above the keyed timeline and snapshots runs, selected take, timeline views and hidden stem IDs, so channel/group/edit undo and redo survive take removal. Ctrl+G ungroups a selected manual group member or extracted parent, and groups multiple selected ungrouped channels; context menus expose both ungroup actions. Empty timelines clear transport tracks and return to original video audio. Completed jobs are filtered against persistently hidden stem IDs in desktop and browser project saves so deleted outputs cannot silently reappear. Deletion dialog now explains Ctrl+Z restoration.
  Mirroring: The timeline, channel and transport modules match across desktop and node pack. Node-specific project adapter and type shape are preserved.
  Validation: TypeScript/Vite builds passed in both repositories. Offline JS tests passed: desktop 213, node pack 142, including history, ungroup, empty transport and completed-job deletion persistence. Git diff --check passed. Versions desktop 0.12.42 and node pack 0.13.35; built node-pack assets regenerated. No live UI, media playback or ComfyUI run was performed. Desktop Windows packaging failed on a locked QuietProcess.exe and electron-builder EPERM rename, including a separate staging directory; existing desktop release EXEs are older.
  Artifacts: src/main.tsx, src/StemTimeline.tsx, src/channels.mjs, src/channels.d.mts, src/media-transport.mjs, src/types.ts, src/web-desktop.mjs, test/channels-rows.test.mjs, test/history-solo.test.mjs, test/media-transport.test.mjs, test/web-desktop.test.mjs, package.json, package-lock.json, pyproject.toml, comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks the parent-delete undo/redo, group shortcuts/context menu, and raw video audio fallback in both running surfaces.

### W-20261024-05: Plain-click range deselection and trash badge (mirrored)

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop
  Time: 2026-10-24T15:54:45+03:00 | Work: W-20261024-05
  Trigger: User reports Shift-picked ranges need another Shift-click to deactivate and asks to remove the selection X and show the picked-channel count as a badge above the trash icon.
  Change: Plain timeline seeking clears the transport range and loop lock before seeking, so the click can move the playhead outside the former loop. Plain clip move and empty timeline clicks also clear the range. Shift/brush picking and modifier gestures retain their current paths. The selection toolbar has one icon-only trash button, with a count badge, accessible label and deletion tooltip; the redundant X, inline count and status-strip selected count are removed. The existing delete confirmation remains.
  Mirroring: StemTimeline.tsx is byte-identical across both repositories. CSS updates applied separately, preserving node pack-specific rules. Existing untracked dubbing media was left untouched.
  Validation: TypeScript/Vite build passed in both repositories. Offline JS tests passed: desktop 209, node pack 138, including a synthetic looped-selection clear and outside seek check. Git diff --check, source mirror hash, version parity and node pack generated asset references passed. Desktop version 0.12.41 and node pack version 0.13.34. No real UI, playback, installer, inference or live ComfyUI tests were run; no new Windows exe was packaged.
  Artifacts: src/StemTimeline.tsx, src/styles.css, test/media-transport.test.mjs, package.json, package-lock.json, node pack pyproject.toml and rebuilt comfy_nodes/StemStudio/app, docs/HANDOFF.md.
  Next: User checks range clearing and channel badge/deletion in the app.

### W-20261024-04: Compact toolbar and momentary knob modes (mirrored)

- Agent: Codex (GPT-6) | Provider: OpenAI | Surface: Codex desktop
  Time: 2026-10-24T15:50:02.050892+03:00 | Work: W-20261024-04
  Trigger: User asks reading the newer handoff first, keeping desktop/node-pack UI mirrored, moving all-muted notice to an icon-only toolbar button, removing selected text, and making colored knob rings and tooltip functions follow held keys.
  Change: All-muted action moved out of the status strip into a normal toolbar bank with VolumeX, accessible label and tooltip; unmute-all/undo behavior retained. Pick bank shows only its numeric count beside existing trash and clear icons; screen-reader label and hover help retain meaning. New shared modifier store uses capture-phase key/pointer flags, explicit Alt/Control key-up release, focus/pagehide/visibility reset, lazy shared subscription and stable snapshots during unchanged pointer movement. Waveform knob's row/video rings remain strictly tied to held modifiers (Alt priority; Ctrl only with backdrop video). Releasing/changing the mode ends an active drag/pending wheel action and commits its last value; focus loss also ends the gesture. Pending RAF preview flushes before final commit so a late preview cannot re-enter sizing/transform state. Level/pan knob shares the same modifier source and ends mismatched gestures consistently. TooltipLayer observes only the armed element's data-tip, reads current text when the delay expires, and refreshes an open tip on a mode change without requiring pointer movement; Alt/Control no longer dismiss the live knob tooltip.
  Mirroring: WaveformKnob, LevelKnob, Tooltip, StemTimeline and modifier module/declaration match byte-for-byte between repositories. Shared CSS edit applied while retaining the node pack-specific Connection/pack-list rules. No desktop-only code copied to the node pack. Pre-existing untracked dubbing media in desktop left untouched.
  Validation:137 offline JS tests pass here, including5 new modifier-store tests for explicit key release with stale event flags, Alt/Ctrl priority, focus/visibility/pagehide reset, missed-key-up pointer repair, stable snapshots, capture listeners and shared subscription cleanup. Both repositories pass TypeScript/Vite builds, mirrored source checks and generated HTML asset-reference checks. Desktop total208; node pack total137. Node-pack package/lock/pyproject versions agree at0.13.33 and its tracked comfy_nodes/StemStudio/app build is regenerated; desktop source/build version0.12.40. Git diff --check passes. No real app/browser/installer launch, media playback, inference, live service probe or installed-user ComfyUI modification performed. No new Windows exe was packaged.
  Limits: Actual stationary-pointer tooltip behavior, Alt OS menu handling, drag/release UX and focus/tab transitions require user UI acceptance; offline state tests and builds do not prove those live behaviors. Existing unrelated feature acceptance remains open.
  Artifacts: src/StemTimeline.tsx, WaveformKnob.tsx, LevelKnob.tsx, Tooltip.tsx, styles.css, modifier-keys.mjs/.d.mts; test/modifier-keys.test.mjs; package files; node pack pyproject.toml and rebuilt app assets; docs/HANDOFF.md.
  Next: User checks the compact toolbar and modifier/tooltip sequence in both environments.

### W-20261023-03: Open in its own tab

- Agent: Claude Sonnet 5.5 | Provider: Anthropic | Surface: Claude Code desktop
  Time: 2026-10-23T00:30:00+03:00 | Work: W-20261023-03
  Change: web/stemstudio.js no longer builds a full-screen overlay with an "Open in a tab" header. Clicking the sidebar tab (or the command) opens /stemstudio/app/index.html in a window named stemstudio-app, so a second click focuses the same tab. The first open happens when the sidebar panel renders; if the browser blocks the pop-up the panel keeps an Open button and says so.
  Validation: JS tests and the existing extension test pass. Not run in a browser.
  Limits: Whether the sidebar render call still counts as a user gesture for pop-up blockers is unconfirmed; the button is the fallback. The app has no ComfyUI chrome in its own tab, so use the browser's tab switcher to return.
  Artifacts: comfy_nodes/StemStudio/web/stemstudio.js, __init__.py comment, README.md, docs/ARCHITECTURE.md, package.json, pyproject.toml.
  Follow-up 0.13.4 (page zoom): in the browser the layout scale is CSS zoom, so popups placed from pointer coordinates landed far from the pointer (tooltips below it, context menus off screen). src/page-zoom.mjs gives the zoom; tooltips, channel/take/delete menus, the preview menu and the floating preview drag and resize convert screen pixels to the zoomed units, and context menus are measured and moved back inside the window (scrollbar if the window is shorter than the menu). Not run in a browser.
  Follow-up 0.13.7 (preview window in the browser): right-clicking the floating preview in the timeline fullscreen mode (arrange mode) opened the browser menu because the node pack had disabled the menu. The preview now moves to a popup (public/preview.html and preview.js, served at /stemstudio/app/) that follows this page's transport over a BroadcastChannel: position, play state and rate about every 300 ms, drift corrected above 0.3 s, muted video, sound stays in the main page. The popup is opened inside the click so it is not blocked, then moved to another display when the Window Management permission (getScreenDetails) is granted; otherwise drag it over. Double-click in the popup toggles fullscreen. After a page reload the popup is found again by a ping. Not run in a browser; whether the browser allows moveTo and resizeTo on the popup, and the permission prompt, are unconfirmed.
  Follow-up (Tab key): Tab switches between the normal view and the arrange view (timeline fullscreen), the same as the layout button, and no longer walks through the controls. Inside dialogs and text fields it keeps its normal job so forms stay usable; Shift+Tab is left alone. Listed in the shortcuts and in the button tooltip. Not run in an app.
  Follow-up (Tab, brush ghost): Tab is now blocked everywhere, dialogs and text fields included (Ctrl and Alt combinations stay with the browser); it only switches the view on the workspace itself. In brush mode, holding Alt no longer lights up the whole timeline: a skeleton channel row (shimmering placeholder bars and a dashed waveform area saying 'New channel') appears under the channels and a click brushes the whole timeline. The shimmer is a transform on a pseudo-element and stops with reduced-motion. Not run in an app.
  Follow-up (groups, playhead): Ctrl+G or the channel right-click menu groups the selected channels; a naming dialog (with an optional colour) comes first. A group is a thin header row with a fold arrow and its members under it; right-click the header to rename, recolour or ungroup, and 'Remove from group' is in the channel menu. A coloured group paints its header and every member (detail channels too); without a colour they take the colour of the topmost member. Groups are saved with the project timeline and are not part of undo. Playhead: there is now one playhead for the whole timeline, a transform on its own compositor layer, instead of a CSS variable on the timeline root that restyled every row on every frame plus a repainted line in each lane, which is what lagged with tall rows. Playback and scrubbing logic are untouched. Cause inferred from the code, not measured in the app. Not run in an app.
  Follow-up (channel colour): every channel can have its own colour. Renaming (double-click the name, Ctrl+R, or 'Rename or recolor...' in the channel menu) now opens the same dialog as groups, with name and colour (Automatic keeps the group or default colour). A channel colour wins over its group colour and is saved with the project timeline. Not run in an app.
  Follow-up (preview after reload): same reload fix as the desktop app. The preview window reports where it sits (also on another display) and the page remembers it (localStorage), so sending the preview again opens it at that place, on the other display, instead of as a plain window or tab; the first time it is still placed with the browser's Window Management permission. The page's own scrollbar is hidden. Not run in a browser.
  Follow-up (preview dots, grain): the preview canvas bars use the theme colour with a dot matrix instead of video black. A fixed grain layer (one tiled noise image, optional compositor-only shift animation) covers the window, with a TEMPORARY floating 'Grain tuner' panel (Ctrl+Alt+G toggles) to change strength, contrast, size, blend, monochrome, animation and pattern live and copy the settings as JSON; once the values are chosen they should be made permanent and the panel removed. Cost not measured; keep the default (static, normal blend). Not run in an app.
  Follow-up (grain skips the video): the grain layer now has the video picture cut out with a clip path (position checked ten times a second, applied only when it moved; the floating preview and the letterboxed picture are handled, a preview sent to another display leaves no hole), so only the interface gets grain. The shift animation moved to an inner element so the cut-out stays put. Dialogs that open over the video do not get grain in that rectangle. Not run in an app.
  Follow-up (grain final): the chosen grain values are now the defaults (strength 0.265, size 0.5, contrast 0.7, overlay blend, monochrome, still, pattern 56) and the temporary Grain tuner panel is gone; the grain layer (with the video cut out) is always on. Overlay blend over the whole window may cost playback smoothness on weak GPUs; not measured. Not run in an app.
  Follow-up (scrollbar): the hidden scrollbar rule now also covers #root, which is the element that scrolls (html and body alone were not enough in the node pack); scrolling itself still works. Not run in a browser.
  Follow-up (mouse icons): the shortcut list shows small SVG mouse icons for Click, Right-click, Double-click, Drag, Middle-drag and Wheel, and lists F11 (full screen is the browser's own F11 here). Not run in a browser.
  Follow-up (no flicker on new channels): when a channel is added the timeline used to clear its rows and bring them back after the new waveform was read. It now keeps the rows already on screen (only removed channels leave) while the new one is read, so existing channels no longer vanish. Playback still pauses, as before. Not run in an app.
  Follow-up (progress skeleton, cursors, header): while a job runs, a skeleton channel row (placeholders laid out exactly like a real row) is shown under the channels and its waveform lane is the progress bar: it fills with ComfyUI's reported progress (a moving bar when none is reported) with the message, percent and an estimated time left (the job's own eta); when the job completes it leaves and the new channel arrives with the existing spring reveal. The Alt brush skeleton uses the same row layout, so the mute, solo and knob placeholders now sit where the real ones do. Header: the connection button and the help button swapped places (layout zoom stays). Cursors: a brush cursor while the brush is on (B or the button); holding Shift over the timeline shows an animated two-bracket range marker that follows the pointer. Not run in an app.
  Follow-up (video export): the current-mix video export no longer fails when channels differ in sample rate or layout (for example a brush channel next to separated stems): the mix is made at the highest rate and widest layout and every channel is resampled while it is read (PyAV AudioResampler; checked on mono 22.05 kHz plus stereo 44.1 kHz). The export container is now MP4 instead of MKV (SaveVideo format mp4, picture packets copied untouched, FLAC audio; a source whose video codec MP4 cannot carry, such as VP8, is refused with a clear message instead of being re-encoded); MKV is still accepted by the node. MP4 plus FLAC muxing was verified with PyAV 18 outside ComfyUI for both separate tracks and the mix; no ComfyUI job was run. The connection button is as tall as the telemetry cards. Needs integration sync + ComfyUI restart (node file changed). Not run in an app.
  Follow-up (save notice): the save notice (video, stem, mix saved and similar) now disappears after 6 seconds or when clicked; it used to stay until the next action. Not run in an app.
  Follow-up (preview behind the timeline): in the arrange view of a video source, a ghost button in the timeline toolbar (beside the layout button) sends the preview behind the timeline: the video panel is fitted to the timeline's rectangle (object-fit cover, re-measured ten times a second and on resize), sits under it and is faded, with pointer input passing through to the timeline. The waveform knob has a third job: with Ctrl held (and the video behind the timeline) it sets the video opacity, with a green ring like Alt's yellow one (Alt wins if both are held); Ctrl+wheel over the knob no longer zooms the page. On/off and opacity are remembered per browser or window (localStorage, not in the project). The grain layer does not cut a hole for the video while it is behind the timeline. Not run in an app.
  Follow-up (backdrop tuning): the background video starts fainter (opacity 0.25 instead of 0.4; a remembered value of exactly 0.4 counts as the old default and becomes 0.25), the channel header cells over it are more opaque (95 percent), and the video's corners use the timeline body's 12 px radius. Not run in an app.
  Follow-up (node pack bottom gap): with the layout scale above 100 percent the node pack page (CSS zoom on the root) was taller than the window, so the timeline touched the bottom edge. The workspace and main heights now divide the viewport height by the page zoom (--page-zoom, 1 when unset, so the desktop app is unchanged), which brings back the bottom gap. Not run in a browser.
  Follow-up (backdrop header fade): over the backdrop video the channel header cells use a left-to-right gradient (dark to nearly clear) and the CHANNEL / MIX cell also fades upward through a masked pseudo-element behind its text, replacing the solid 95 percent fill. First try; the extent of the fade is easy to tune in styles.css (.multitrack.is-backdrop). Not run in an app.
  Follow-up (brush skeleton row): with the brush on, the skeleton row is always shown under the channels (not only while Alt is held), and it is scrolled into view when the channel list reaches the bottom (on entering brush mode and when Alt shows the whole-timeline variant). The region being picked is no longer drawn across every channel (and in the ruler): it is painted only inside the skeleton row, a yellow fill with a light moving stripe (a transform animation, so it costs no repaint), and stays there while the prompt dialog is open. Alt+click still brushes the whole timeline (the row then shows a full-width fill). While the brush is on, a Shift range selection is also drawn only in that row. Not run in an app.
  Follow-up (shift marker, pan): the animated Shift range marker now appears at once where the pointer already is (the last pointer position is remembered), instead of after the first movement. Pan: holding Ctrl turns every channel's level knob into a left/right control (white ring, a centre mark, L and R letters; drag up is right, double-click centres, Ctrl+wheel and Ctrl+arrows nudge; Ctrl+wheel no longer zooms the page over a knob). Pan is a balance: the side away from the pan direction is turned down linearly, so the centre sounds exactly as before and a centred channel is wired straight to the output. It is part of each channel's mix state, so it is saved with the project timeline (validated: -1 to 1), included in undo, and applies to playback (extra gain nodes only while a channel is off centre), to the mix export (renders stereo when any channel is panned, otherwise mono as before; the WAV writer takes one or two channels) and to the video export mix (the channel node has an optional pan input; the mix goes stereo when needed; separate-tracks mode ignores pan). Needs integration sync + ComfyUI restart for the video export. Not run in an app.
  Follow-up (pan fix, readout): panning a mono channel only worked to one side because the Web Audio splitter reads a mono signal as left only; the channel is now doubled to two channels (speaker up-mix) before the splitter, in playback and in the mix export, so mono channels pan both ways with no stereo source needed (the video export already resampled to stereo). The Ctrl pan letters moved above the knob so they no longer overlap the Solo button. The value card shown while turning a knob (dB or pan) was clipped by its row and sat under the clip boxes; it is now drawn on the page itself above everything. Not run in an app.
  Follow-up (waveform knob performance): turning the waveform height knob moved a CSS variable on the timeline root (restyling every element) that scaled each clip's SVG path (redrawing thousands of line segments per clip every frame). The scale is now applied to each clip's whole picture (SVG element) and, while the knob turns, written directly to those elements and promoted to their own layers for that moment, so each frame is a compositor transform with no restyle and no path redraw; the value is committed to state once on release, which re-rasters crisply. The SVG now has overflow visible so gain-boosted peaks still extend past the scaled height up to the clip box, as before. Needs a real check with many channels and tall rows; not measured. Not run in an app.
  Follow-up (waveform knob, real time): the previous attempt still lagged by about half a second while turning. Now, like the row resize, the clip pictures are hidden while the waveform knob turns and every clip shows two full-width lines at the target height (a CSS custom property written to each clip only, so the rest of the tree is not restyled); on release the state is committed and the waveforms are drawn once, at once. The direct SVG transform writes and layer promotion of the previous attempt were removed. Not measured. Not run in an app.
  Follow-up (guide lines): the waveform knob guide lines are dashed and more muted (45 percent of the channel colour). Not run in an app.
  Follow-up (extract dialog, range): The Extract sound dialog now has two pages, Yolo (default: MERL MRX, BandIt v2 or SFC-Locoformer run again on the channel or on the range chosen on it, with nothing to type or pick) and Targeted (SAM Audio, USS, GuideSep as before). The dialog keeps one fixed size on every page and model (only the middle part scrolls). A classic separator on a range crops the channel once and restores each of its three outputs to its place on the timeline (the range graph used to restore only two outputs and assumed a target run); results nest under the channel in its colour like the other extractions. A range drawn with Shift (or the brush) on a channel is now highlighted only on that channel (drawn on the ruler it still marks every channel); the right-click Extract items use that range only on the channel it was drawn on, otherwise the whole channel. While a range is active the gain handle also shows only on its channel. Needs integration sync only if the range nodes are missing; no node change. Not run in an app.
  Next: User verifies.

  Follow-up 0.13.5: (1) dialogs and context menus fit the window at any layout zoom (--page-zoom is set with the CSS zoom; max-height is divided by it); the Models page shows ten compact cards on one screen. (2) Connection dialog in the node pack: model packs are a clear list (name, license, size, state), the consent box shows only while something is missing, the Proxy status is hidden and the footer is Check and Done. (3) Projects: reload could silently make an empty 'Untitled project' when the last project failed to open, hiding existing work. Boot now reports the reason, tries the other projects, and creates a new empty one only when none can be opened; the last project is also written to userdata/stemstudio/last.json so another address or browser reopens it; project writes use keepalive so the last autosave survives a page close. The earlier project with runs was intact on disk (reopen it from Projects). Not run in a browser.

  Follow-up (lost brush results, engine check timeouts, all muted): Evidence from the user's ComfyUI: project a8698663 had one brush channel saved, while output/StemStudio/<project>/ held a second brush file written 2 minutes later that never reached the project; later attempts showed 'Audio engine could not be checked: signal timed out'; the saved mix had every channel muted (no solo, no code path found that does this by itself). Causes addressed: (1) the engine probe sent 22 requests at once with a 5 s limit, so a ComfyUI busy with a GPU job timed out, and a timed-out optional node counted as 'not installed'. Now 5 requests at a time, 20 s limit, one retry, an unreachable node fails the probe instead of being reported missing, and a failed probe falls back to the last good answer (marked stale). (2) A finished job lived only in the latest state, so starting the next job before the interface had read it dropped it. Finished jobs that were never delivered are now handed over once as job.earlier and added to the project like any result (Separation.poll in Electron, stemStatus in the browser adapter). (3) When every channel is muted the timeline status line says so with an Unmute all button. Not proven: why the second result was not read in this case (a hidden browser tab slows timers) and what muted every channel; this makes both visible and recoverable. Not run in an app or browser.

### W-20261022-02: Help panel, rename, brush icon (ported from desktop 0.12.11)

- Agent: Claude Sonnet 5.5 | Provider: Anthropic | Surface: Claude Code desktop
  Time: 2026-10-22T23:30:00+03:00 | Work: W-20261022-02
  Change: Ported from the desktop repository: question-mark help button, Help panel with Shortcuts (tinted groups) and Models (exact pinned disk sizes, where each model runs, and peak VRAM, RAM and CPU measured on this PC while jobs run, kept in localStorage), channel rename (double-click name or Ctrl+R; the label is saved, the file is untouched), brush icon on channels made by the brush (kind 'brush' saved in the project), stack icon for BandIt and music icon for the 6-stem model. The browser adapter saves renamed labels and the kind. The ComfyUI sidebar tab was missing because the desktop app's dev loop had overwritten this pack's `__init__.py` in custom_nodes/StemStudio with its own copy (no WEB_DIRECTORY, no routes); the desktop repository now skips its copy when this pack is installed.
  Validation: TypeScript, build, 112 JS tests, Python tests unchanged. Not run in ComfyUI.
  Limits: Measured usage depends on ComfyUI's /system_stats; CPU is the shared machine load. Old brush channels have no kind.
  Artifacts: src/{ShortcutsPanel,StemTimeline,main,ModelPicker,web-desktop}, src/{usage,model-info,shortcuts}.mjs, src/styles.css, comfy_nodes/StemStudio/app, package.json, pyproject.toml, tests.
  Next: User installs this repository as a clone in custom_nodes (not the desktop copy) and verifies.

### W-20261022-01: Repository split

- Agent: Claude Sonnet 5.5 | Provider: Anthropic | Surface: Claude Code desktop
  Time: 2026-10-22T21:00:00+03:00 | Work: W-20261022-01
  Change: The node pack mode, written in a worktree of the desktop repository since 2026-10-17 and merged with desktop 0.12.10 (graph builders, brush/music/MMAudio, batch, mix export, live progress), was moved into this repository. Desktop-only code (Electron main process, preload, setup worker, installer packaging, managers that need Node) was left out. Pure modules shared with the desktop app are in `src/shared`, `src/graphs.mjs`, `src/engine-status.mjs`.
  Validation: TypeScript, `npm run build`, JS tests and Python tests pass; the installed copy in a local ComfyUI was syntax-checked with that ComfyUI's Python. Nothing was run in a real ComfyUI frontend or browser; no download, pip or model preparation was run.
  Limits: Never opened in a real ComfyUI frontend: sidebar registration, the overlay, annotated file names for LoadAudio/LoadVideo, browser file writing. Non-Windows platforms are untested. Desktop-only tests were not carried over; the desktop repository keeps them.
  Artifacts: whole repository.
  Next: User verifies in ComfyUI.
