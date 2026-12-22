"""Check both delivery inventories against the working files and Git's tracked paths."""
import hashlib
import json
from pathlib import Path
import subprocess


ROOT = Path(__file__).resolve().parents[1]


def check():
    names = subprocess.check_output(['git', '-C', str(ROOT), 'ls-files', '-z']).decode('utf-8')
    tracked = {name for name in names.split('\0') if name}
    if not tracked:
        raise ValueError('No tracked files')
    records = json.loads((ROOT / 'repository-delivery.json').read_text(encoding='utf-8'))['files']
    indexed = {r['path']: r for r in records}
    if len(indexed) != len(records) or set(indexed) != tracked - {'SHA256SUMS', 'repository-delivery.json'}:
        raise ValueError('Tracked files differ from the delivery manifest')
    if b'\r' in (ROOT / 'SHA256SUMS').read_bytes():
        raise ValueError("Use LF line endings so sha256sum can read every file name")
    lines = (ROOT / 'SHA256SUMS').read_text(encoding='utf-8').splitlines()
    sums = {line[66:]: line[:64] for line in lines}
    if len(sums) != len(lines) or set(sums) != tracked - {'SHA256SUMS'}:
        raise ValueError('Incomplete checksum inventory')
    for name, expected in sums.items():
        item = ROOT / name
        if item.resolve() != item or not item.is_file():
            raise ValueError(f'Not a regular file: {name}')
        data = item.read_bytes()
        digest = hashlib.sha256(data).hexdigest()
        if expected != digest:
            raise ValueError(f'Checksum mismatch: {name}')
        if name in indexed and (indexed[name]['bytes'] != len(data) or indexed[name]['sha256'] != digest):
            raise ValueError(f'Delivery record mismatch: {name}')
    print(f'Checked {len(sums)} file checksums and {len(indexed)} delivery entries.')


if __name__ == '__main__':
    check()
