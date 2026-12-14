import hashlib
import importlib.util
import json
from pathlib import Path
import tempfile
import types
import unittest

spec = importlib.util.spec_from_file_location('config_export', Path(__file__).resolve().parents[1] / 'parser/UnityFSParser.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


def asset(name, fail=False):
    def read():
        if fail:
            raise ValueError('broken asset')
        return types.SimpleNamespace(m_Name=name, m_Script='data')
    return types.SimpleNamespace(type=types.SimpleNamespace(name='TextAsset'), read=read)


class ExportTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(prefix='export-proof-')
        self.root = Path(self.tmp.name)
        data = b'fixture bundle'
        (self.root / 'pgame_configs_bytes').write_bytes(data)
        manifest = {'version': '20270101000000', 'items': {'ConfigPackage/pgame_configs_bytes': {'fileHash': hashlib.md5(data).hexdigest()}}}
        (self.root / 'PackageManifest_ConfigPackage.json').write_text(json.dumps(manifest))

    def tearDown(self):
        self.tmp.cleanup()

    def run_export(self, names, broken=False):
        objects = [asset(n) for n in names]
        if broken:
            objects.append(asset('bad', fail=True))
        module.export(self.root, load=lambda _: types.SimpleNamespace(objects=objects))

    def test_full_new_and_historical_exports(self):
        self.run_export(sorted(module.REQUIRED))
        self.assertEqual(len(json.loads((self.root / 'export/.inventory.json').read_text())['files']), len(module.REQUIRED))
        self.run_export(sorted(module.REQUIRED | module.RETIRED))
        self.assertTrue((self.root / 'export/autoCardbook.bytes').exists())

    def test_failure_invalidates_prior_proof(self):
        self.run_export(sorted(module.REQUIRED))
        with self.assertRaisesRegex(ValueError, 'broken asset'):
            self.run_export(sorted(module.REQUIRED), broken=True)
        self.assertFalse((self.root / 'export/.inventory.json').exists())
        self.assertTrue((self.root / 'export/moves.bytes').exists())

    def test_unsafe_duplicate_partial_and_missing_critical(self):
        required = sorted(module.REQUIRED)
        for names in [required + ['../evil'], required + ['Moves'], required + ['autoCardbook'], required[1:], sorted((module.REQUIRED - {'autoCardBuffWiki'}) | module.RETIRED)]:
            with self.subTest(names=names), self.assertRaises(ValueError):
                self.run_export(names)
        self.assertFalse((self.root.parent / 'evil.bytes').exists())

    def test_corrupt_bundle_rejected(self):
        (self.root / 'pgame_configs_bytes').write_bytes(b'bad')
        with self.assertRaisesRegex(ValueError, 'does not match'):
            self.run_export(sorted(module.REQUIRED))

    def test_historical_wiki_exception_is_exact_and_requires_all_four(self):
        sha = '6ffa46b114e399ebabbda5772af41f3f5f31767417bed62e94378e1a5fc9932f'
        self.assertTrue(module.historical_wiki_allowed(sha, module.RETIRED, {'autoCardBuffWiki'}))
        self.assertFalse(module.historical_wiki_allowed('other', module.RETIRED, {'autoCardBuffWiki'}))
        self.assertFalse(module.historical_wiki_allowed(sha, set(), {'autoCardBuffWiki'}))
        self.assertFalse(module.historical_wiki_allowed(sha, module.RETIRED, {'autoCardBuffWiki', 'moves'}))
