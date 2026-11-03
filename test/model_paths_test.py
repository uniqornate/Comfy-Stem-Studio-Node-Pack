import importlib.util
import json
import tempfile
import types
import unittest
from pathlib import Path
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('model_paths', Path(__file__).parent.parent / 'comfy_nodes' / 'StemStudio' / 'model_paths.py')
model_paths = importlib.util.module_from_spec(spec); spec.loader.exec_module(model_paths)


class FakeFolderPaths:
    def __init__(self, models_dir, categories):
        self.models_dir = models_dir
        self.folder_names_and_paths = {name: ([], set()) for name in categories}

    def add_model_folder_path(self, name, path):
        self.folder_names_and_paths.setdefault(name, ([], set()))[0].append(path)


class ModelPathsTest(unittest.TestCase):
    def test_separator_choices_only_include_complete_weight_files(self):
        module_spec = importlib.util.spec_from_file_location('extra_nodes_models', Path(__file__).parent.parent / 'comfy_nodes' / 'StemStudio' / 'extra_nodes.py')
        extra_nodes = importlib.util.module_from_spec(module_spec); module_spec.loader.exec_module(extra_nodes)
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / 'vendor_extra').mkdir()
            integrity = {'mrx/adapted_loudness.pth': {'size': 4}, 'bandit-v2/checkpoint-multi.ckpt': {'size': 5},
                         'sfc-locoformer-dnr/model.pth': {'size': 6}, 'sfc-locoformer-dnr/merged_config.yaml': {'size': 3}}
            (root / 'vendor_extra/integrity.json').write_text(json.dumps(integrity))
            with patch.object(extra_nodes, 'HERE', root), patch.object(extra_nodes, 'model_root', return_value=root):
                self.assertEqual(extra_nodes.available_models(), ['Install a model in Stem Studio'])
                (root / 'mrx').mkdir(); (root / 'mrx/adapted_loudness.pth').write_bytes(b'1234')
                self.assertEqual(extra_nodes.available_models(), ['mrx'])
                (root / 'sfc-locoformer-dnr').mkdir(); (root / 'sfc-locoformer-dnr/model.pth').write_bytes(b'123456')
                self.assertEqual(extra_nodes.available_models(), ['mrx'])
                (root / 'sfc-locoformer-dnr/merged_config.yaml').write_bytes(b'cfg')
                self.assertEqual(extra_nodes.available_models(), ['mrx', 'sfc'])

    def test_brush_folder_joins_native_loader_lists_without_creating_categories_or_duplicates(self):
        with tempfile.TemporaryDirectory() as models:
            fake = FakeFolderPaths(models, ['checkpoints', 'text_encoders'])
            model_paths.register(fake); model_paths.register(fake)
            brush = str(Path(models) / 'audio_separation' / 'stable-audio-3')
            self.assertEqual(fake.folder_names_and_paths['checkpoints'][0], [brush])
            self.assertEqual(fake.folder_names_and_paths['text_encoders'][0], [brush])
            self.assertNotIn('clip', fake.folder_names_and_paths)
            self.assertEqual(fake.folder_names_and_paths['audio_separation'][0].count(str(Path(models) / 'audio_separation')), 1)


if __name__ == '__main__': unittest.main()
