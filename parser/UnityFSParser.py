import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import tempfile

import UnityPy

ROOT = Path(__file__).resolve().parent.parent
REQUIRED = {'monsters', 'moves', 'buff', 'achievements', 'autocardBuff', 'autocardSeason', 'pvp_expert_seasonrank', 'autoCardBuffWiki'}
RETIRED = {'autocardCondition', 'autocardEffect', 'autoCardRecom', 'autoCardbook'}
NAME = re.compile(r'^[A-Za-z0-9_]+$')
RESERVED = {'CON', 'PRN', 'AUX', 'NUL', *(f'COM{i}' for i in range(1, 10)), *(f'LPT{i}' for i in range(1, 10))}


def historical_wiki_allowed(bundle_sha256, names, missing):
    return (bundle_sha256 == '6ffa46b114e399ebabbda5772af41f3f5f31767417bed62e94378e1a5fc9932f' and RETIRED.issubset(names) and missing == {'autoCardBuffWiki'})


def export(package: Path, load=UnityPy.load):
    manifest_raw = (package / 'PackageManifest_ConfigPackage.json').read_bytes()
    manifest = json.loads(manifest_raw)
    if not re.fullmatch(r'\d{14}', str(manifest.get('version', ''))):
        raise ValueError('Invalid ConfigPackage manifest version')
    matches = [v for k, v in manifest['items'].items() if k.replace('\\', '/').lower() == 'configpackage/pgame_configs_bytes']
    if len(matches) != 1:
        raise ValueError('Manifest must contain one config bundle')
    expected = matches[0]['fileHash'].lower()
    if not re.fullmatch(r'[0-9a-f]{32}', expected):
        raise ValueError('Invalid config bundle hash')
    bundle = package / 'pgame_configs_bytes'
    data = bundle.read_bytes()
    if hashlib.md5(data).hexdigest() != expected:
        raise ValueError('Config bundle does not match manifest')
    destination = package / 'export'
    if destination.is_symlink():
        raise ValueError('Export directory cannot be a symlink')
    marker = destination / '.inventory.json'
    if marker.exists():
        marker.unlink()
    stage = Path(tempfile.mkdtemp(prefix='.export-', dir=package))
    backup = None
    try:
        entries = []
        seen = set()
        env = load(str(bundle))
        for obj in env.objects:
            if obj.type.name != 'TextAsset':
                continue
            asset = obj.read()
            name = asset.m_Name
            if not isinstance(name, str) or not NAME.fullmatch(name) or name.upper() in RESERVED:
                raise ValueError(f'Unsafe asset name: {name!r}')
            folded = name.casefold()
            if folded in seen:
                raise ValueError(f'Duplicate asset name: {name}')
            seen.add(folded)
            raw = asset.m_Script.encode('utf-8', 'surrogateescape')
            (stage / f'{name}.bytes').write_bytes(raw)
            entries.append({'name': name, 'size': len(raw), 'sha256': hashlib.sha256(raw).hexdigest()})
        names = {entry['name'] for entry in entries}
        missing = REQUIRED - names
        historical_wiki = historical_wiki_allowed(hashlib.sha256(data).hexdigest(), names, missing)
        if missing and not historical_wiki:
            raise ValueError('Missing critical config tables')
        present = RETIRED & names
        if present and present != RETIRED:
            raise ValueError('Legacy tables are only partially present')
        inventory = {'version': manifest['version'], 'manifest_sha256': hashlib.sha256(manifest_raw).hexdigest(), 'bundle_md5': expected, 'bundle_sha256': hashlib.sha256(data).hexdigest(), 'files': sorted(entries, key=lambda x: x['name'])}
        (stage / '.inventory.json').write_text(json.dumps(inventory, ensure_ascii=True, indent=2), encoding='utf-8')
        if destination.exists():
            backup = Path(tempfile.mkdtemp(prefix='.export-backup-', dir=package))
            backup.rmdir()
            os.replace(destination, backup)
        try:
            os.replace(stage, destination)
        except BaseException:
            if backup is not None:
                os.replace(backup, destination)
                backup = None
            raise
        if backup is not None:
            shutil.rmtree(backup)
        print(f'Exported {len(entries)} TextAssets')
    finally:
        if stage.exists():
            shutil.rmtree(stage)


if __name__ == '__main__':
    export(ROOT / 'ConfigPackage')
