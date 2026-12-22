# Changelog

## v0.1.0 (2026-12-22)

Download page for the personal edition

### Added
- A page that offers the personal edition's files from the newest published release, each with its SHA-256.
- A box that checks a downloaded file in the browser, and the commands to check it yourself.
- A GitHub Pages workflow that rebuilds the page on a push, once a day and by hand.

### Checks
- `npm run typecheck` and `npm test` pass.
- Not run: a build, the Pages workflow. The page shows no downloads until a release with personal edition files is published.
