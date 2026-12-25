# RepoMemo-Site

The source of [repomemo.com](https://repomemo.com), the download page and documentation of [RepoMemo](https://github.com/winksen/RepoMemo): the personal edition's files with their SHA-256 and a way to check them, and guides to running a team server.

**Current version:** `0.1.16` ([changelog](CHANGELOG.md))

## How it gets its data

`npm run release` reads the newest **published** release (drafts and pre-releases are left out), takes the `RepoMemo-Personal_*` files and their lines in `SHA256SUMS`, and writes `src/release.json`. The binaries stay on GitHub Releases. A file without a checksum stops the run, and the last published site stays up.

A `.dmg`, `.AppImage` or `.deb` named `RepoMemo-Personal_*` shows up under macOS or Linux by itself.

After publishing a release, run **Actions › Pages › Run workflow**, or wait for the daily run.

## Documentation pages

`src/docs/pages.ts` lists them: address, title and the file of the main repository each is written from. Their content is in `src/docs/content/`. Nothing is copied over automatically, so when a guide changes in the main repository, change the page here. A new page needs an entry in `pages.ts` and its sections in `src/docs/Docs.tsx`; `npm test` checks the links between pages.

## Search engines

`npm run build` builds the site, builds it again for Node (`src/server.tsx`) and runs `scripts/prerender.mjs`, which writes every page as its own file with its content and head tags, plus `404.html` and `sitemap.xml`. GitHub Pages serves files only.

Titles, descriptions and the day each docs page last changed are in `src/docs/pages.ts`, the home page's in `src/seo.ts`. Change the day when you change a page's content. `public/<key>.txt` is the IndexNow key the workflow sends; `public/og.png` is the picture shown when a link is shared.

### AI engines

The same build turns each page into Markdown (`scripts/markdown.mjs`) and writes `llms.txt` and `llms-full.txt`. The facts in them and on `/about/` are in `src/faq.ts`: change them there, and keep them to what RepoMemo's README, PRIVACY.md and SUPPORT.md say. `public/robots.txt` lets every crawler in; it says nothing about training, which is the owner's call (`ai-train=yes` or `no` on the `Content-Signal` line).

To finish by hand, once: add `repomemo.com` to Google Search Console and Bing Webmaster Tools and submit `https://repomemo.com/sitemap.xml`.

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
