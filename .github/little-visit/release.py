"""One-day Pages cutover. Run at the public repository root on a GitHub-hosted runner."""
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import time
from urllib.request import urlopen

DAY = dt.date(2027, 1, 15)
KST = dt.timezone(dt.timedelta(hours=9))
REGIONS = ('us', 'kr', 'jp', 'cn', 'tw')
SITE = 'https://lepurecafe.github.io/cat-break-site/'
REPO = 'lepurecafe/cat-break-site'
DIRECTORY = Path('.github/little-visit')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def site_tree(ref, cwd=None):
    # Check the rest of the published tree, without the workflow or index itself.
    entries = subprocess.check_output(['git', 'ls-tree', '-z', ref], cwd=cwd).split(b'\0')
    return digest(b'\0'.join(e for e in entries if e and e.split(b'\t',1)[1] not in (b'.github', b'index.html')))


def available(version):
    if not re.fullmatch(r'[0-9]+(?:\.[0-9]+)*', version):
        raise ValueError('Invalid store version')
    return tuple(map(int, version.split('.'))) >= (1, 5)


def lookup(region):
    url = 'https://itunes.apple.com/lookup?id=6814966578&entity=macSoftware&country=' + region
    with urlopen(url, timeout=20) as response:
        results = json.load(response)['results']
    matches = [entry['version'] for entry in results if str(entry.get('trackId')) == '6814966578']
    if len(matches) != 1:
        raise ValueError('No unique result for Little Visit in ' + region)
    return matches[0]


def today():
    return dt.datetime.now(KST).date()


def has_release():
    versions = {region: lookup(region) for region in REGIONS}
    print('Mac App Store', versions, flush=True)
    return all(available(version) for version in versions.values())


def verify_public(expected):
    with urlopen(SITE + '?release-check=' + expected[:12], timeout=20) as response:
        return digest(response.read()) == expected


def rebuild(expected):
    # A push with GITHUB_TOKEN does not itself trigger branch-based Pages.
    subprocess.run(['gh', 'api', '--method', 'POST', 'repos/' + REPO + '/pages/builds'], check=True)
    for _ in range(25):
        time.sleep(10)
        if verify_public(expected):
            print('Verified published release', expected)
            return
    raise RuntimeError('Pages did not serve the approved release in time')


def main():
    event = os.environ['GITHUB_EVENT_NAME']
    if os.environ['GITHUB_REPOSITORY'] != REPO or os.environ['GITHUB_REF'] != 'refs/heads/main':
        raise RuntimeError('Unexpected repository or branch')
    dry_run = event == 'workflow_dispatch'
    if not dry_run and (event != 'schedule' or today() != DAY):
        print('Outside the approved release date. No changes.')
        return

    manifest = json.loads((DIRECTORY / 'approved.json').read_text())
    index = Path('index.html')
    release = (DIRECTORY / 'release.html').read_bytes()
    current = digest(index.read_bytes())
    if (digest(release) != manifest['release'] or site_tree('HEAD') != manifest['tree']
            or current not in (manifest['teaser'], manifest['release'])):
        raise RuntimeError('Site changed since review. No deployment.')
    if current == manifest['release']:
        if not verify_public(current):
            if dry_run:
                raise RuntimeError('Release not visible on Pages')
            rebuild(current)
        print('Release already committed. No index change.')
        return

    ready = has_release()
    if dry_run:
        if not verify_public(current):
            raise RuntimeError('Published page differs from reviewed teaser')
        print('Dry run passed. Release available:', ready, 'No changes.')
        return
    if not ready:
        now = dt.datetime.now(KST)
        if now.date() == DAY and now.hour == 23:
            raise RuntimeError('Still waiting at the last check. Teaser retained.')
        print('Waiting for all five storefronts. Teaser retained.')
        return
    if today() != DAY:
        raise RuntimeError('Release window closed during checks')
    index.write_bytes(release)
    subprocess.run(['git', '-c', 'user.name=github-actions[bot]', '-c',
                    'user.email=41898282+github-actions[bot]@users.noreply.github.com',
                    'commit', '-m', 'Open Little Visit downloads after App Store release',
                    '--', 'index.html'], check=True)
    subprocess.run(['git', 'push', 'origin', 'HEAD:refs/heads/main'], check=True)
    rebuild(manifest['release'])


if __name__ == '__main__':
    main()
