"""Refresh explicit skill and complete-repository delivery allowlists."""
import hashlib
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXCLUDED = {'.git','.venv','runs','.local','__pycache__','build','dist'}


def public_files(directory):
    return sorted(p for p in directory.rglob('*') if p.is_file()
                  and not any(part in EXCLUDED or part.endswith('.egg-info') for part in p.relative_to(directory).parts)
                  and p.suffix not in {'.pyc','.zip'} and not p.name.startswith('.env'))


def main():
    # Package reviewed, tracked files only. Never include unrelated local test data.
    names = subprocess.check_output(['git', '-C', str(ROOT), 'ls-files', '-z']).decode('utf8')
    tracked = {ROOT / name for name in names.split('\0') if name}
    if not tracked or any(p.resolve() != p or not p.is_file() for p in tracked):
        raise ValueError('Build only from an intact checkout with regular tracked files.')
    skill = ROOT / 'skills/origin-mpms-import'
    files = [p.relative_to(skill).as_posix() for p in public_files(skill) if p in tracked and p.name != 'delivery.json']
    requirements = [
        {'id':'complete-repository','kind':'host','handling':'Keep this skill inside the complete repository/plugin, including root scripts, cases and third_party. A folder-only skill export provides conversion helpers but not the repository-owned Origin pipeline.'},
        {'id':'python-runtime','kind':'rebuild','handling':'Run the repository scripts/bootstrap.ps1 with Python 3.13.9 on Windows x64; requirements-win64.lock.txt includes maintained image/PDF dependencies. See docs/validation.md for the historical native run. Conversion-only uses requirements.txt.'},
        {'id':'origin-desktop','kind':'host','handling':'Provide licensed, activated Origin/OriginPro. Native validation is measured on OriginPro 2026 10.30018; doctor never connects to it.'},
        {'id':'origin-mcp','kind':'bundle','handling':'The complete repository includes third_party/origin-mcp at ddab4420ccc7d17c056285b3b75191b1b81e48e5 with upstream MIT/NOTICE and a byte-level provenance manifest.'},
        {'id':'input-and-mass','kind':'input','handling':'Supply an MPMS3 measurement DAT and explicitly confirmed sample mass in mg, or raw emu. Named cases use their catalog settings.'},
        {'id':'owned-session','kind':'configure','handling':'The adapter generates a private per-run loopback endpoint and authenticated handshake; no shared session or token is used.'},
        {'id':'other-origin-versions','kind':'unsupported','handling':'Origin 2018-2025, non-Windows native plotting, independent machines and clean operating systems have not been hardware validated.'},
    ]
    version = json.loads((ROOT / 'plugin.json').read_text(encoding='utf-8'))['version']
    (skill / 'delivery.json').write_text(json.dumps({'schema_version':1,'name':'origin-mpms-import','version':version,
                                                  'files':files,'requirements':requirements},indent=2)+'\n', encoding='utf-8', newline='\r\n')
    records = [{'path':p.relative_to(ROOT).as_posix(),'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
               for p in public_files(ROOT) if p in tracked and p.name not in {'repository-delivery.json','SHA256SUMS','SHA256SUMS.txt'}]
    (ROOT / 'repository-delivery.json').write_text(json.dumps({'schema_version':1,'name':'origin-magnetometry-codex-skills','version':version,
                                                              'files':records,'requirements':requirements},indent=2)+'\n', encoding='utf-8', newline='\r\n')
    sums = []
    for file in sorted(tracked, key=lambda f: f.relative_to(ROOT).as_posix()):
        if file == ROOT / 'SHA256SUMS':
            continue
        name = file.relative_to(ROOT).as_posix()
        sums.append(f'{hashlib.sha256(file.read_bytes()).hexdigest()}  {name}')
    (ROOT / 'SHA256SUMS').write_bytes(('\r\n'.join(sums) + '\r\n').encode('utf-8'))
    print(json.dumps({'skill_files':len(files),'repository_files':len(records)}))


if __name__ == '__main__':
    main()
