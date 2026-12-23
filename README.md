# RepoMemo-Site

The source of [repomemo.com](https://repomemo.com), the download page of [RepoMemo](https://github.com/winksen/RepoMemo): the personal edition's files, their SHA-256, and a way to check them.

**Current version:** `0.1.10` ([changelog](CHANGELOG.md))

## How it gets its data

`npm run release` reads the newest **published** release (drafts and pre-releases are left out), takes the `RepoMemo-Personal_*` files and their lines in `SHA256SUMS`, and writes `src/release.json`. The binaries stay on GitHub Releases. A file without a checksum stops the run, and the last published site stays up.

A `.dmg`, `.AppImage` or `.deb` named `RepoMemo-Personal_*` shows up under macOS or Linux by itself.

After publishing a release, run **Actions › Pages › Run workflow**, or wait for the daily run.

## Work on it

```bash
npm install
npm test
npm run dev
```

To see the page with files before there is a release, paste this into `src/release.json` (do not commit it):

```json
{
  "repo": "winksen/RepoMemo",
  "release": {
    "version": "0.0.0-sample",
    "date": "2026-12-22T00:00:00Z",
    "url": "#",
    "sumsUrl": "#",
    "files": [
      { "name": "RepoMemo-Personal_0.0.0_x64-setup.exe", "os": "windows", "label": "Installer, 64-bit", "size": 31457280, "url": "#", "sha256": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855" }
    ]
  }
}
```

That SHA-256 is of an empty file, so dropping an empty file shows a match and any other shows a mismatch.

## Publish it on repomemo.com

1. Create `RepoMemo-Site` on GitHub and push `main`.
2. **Settings › Pages**: set *Source* to **GitHub Actions**.
3. Verify the domain for the organization (**Organization settings › Pages › Add a domain**), so nobody else can claim it for their own Pages site.
4. **Settings › Pages › Custom domain**: `repomemo.com`.
5. At the domain's registrar, add:

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `repomemo.github.io` (the owner of this repository, then `.github.io`) |

6. When the check passes, tick **Enforce HTTPS**.

The name and logo belong to the RepoMemo project: see its [name and logo policy](https://github.com/winksen/RepoMemo/blob/main/TRADEMARK.md).
