# Changelog

## v0.1.1 (2026-12-22)

The page opens with what RepoMemo is

### Changed
- The page starts with a hero: what RepoMemo is, buttons to the downloads and to GitHub, an example of a cited answer, and what you can keep, search and ask. Before, it was a short text box above the downloads.

### Checks
- `npm run typecheck`, `npm test` and a build pass. The light theme was looked at in headless Edge at 1280 and 500 pixels wide.
- Not run: the dark theme, the page with a published release, the Pages workflow.

## v0.1.0 (2026-12-22)

Download page for the personal edition

### Added
- A page that offers the personal edition's files from the newest published release, each with its SHA-256.
- A box that checks a downloaded file in the browser, and the commands to check it yourself.
- A GitHub Pages workflow that rebuilds the page on a push, once a day and by hand.

### Checks
- `npm run typecheck` and `npm test` pass.
- Not run: a build, the Pages workflow. The page shows no downloads until a release with personal edition files is published.
