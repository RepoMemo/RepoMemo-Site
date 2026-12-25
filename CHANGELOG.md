# Changelog

## v0.1.17 (2026-12-25)

The docs describe RepoMemo 0.13.90, with PostgreSQL

### Added
- Requirements: SQLite or PostgreSQL, what a PostgreSQL of your own needs, and that PostgreSQL support is in preview.
- How to run it: moving from SQLite to PostgreSQL, and cutting off all cloud AI.
- Accounts for programs, the support bundle, the Grafana dashboard, stored files in a bucket, and new start errors.

### Changed
- The pages were written from 0.13.7 and said RepoMemo keeps its data in SQLite only. The container setup script now uses PostgreSQL unless `--sqlite` is given, and the pages and the FAQ say so.
- Backups: containers make one every 24 hours; the Windows installer and a direct install make none until it is set. The page said they were automatic for all.
- The server backs up before a new release changes the database.
- The roadmap link for several servers leads to the 0.15 plan, where those rows are now.
- `REPOMEMO_MAX_UPLOAD_MB` is marked as set in the environment only.

### Checks
- `npm run typecheck`, `npm test` and `npm run build` pass. The built pages were looked at in headless Edge, wide and narrow, with no console errors.
- The facts were read from the guides and code of RepoMemo 0.13.90. None of its commands was run.

## v0.1.16 (2026-12-25)

AI engines get an About page, llms.txt and Markdown pages

### Added
- `/about/`: what RepoMemo is, what works without AI, where data stays, what it runs on, its license and where to get help, as questions with direct answers, also in structured data (FAQ).
- `llms.txt` with those facts and a link to every page, `llms-full.txt` with all of them in one file, and each page as Markdown beside it (`index.md`), named in the page's head.
- Structured data for the software and its source code, and a support address on the organization.
- A `Content-Signal` line in `robots.txt`: search and AI answers may use the site. Training is not stated.
- The day each docs page was last changed, shown under it.

### Checks
- `npm run typecheck`, `npm test` and `npm run build` pass; the build stops if a page's Markdown has no heading. In headless Edge on the built files: the new page and the others open without errors.
- Not run: the Pages workflow, a structured-data validator, and whether any AI engine reads or cites the files.
- Not possible on GitHub Pages: `Link` headers and answering a request for Markdown at the page's own address.

## v0.1.15 (2026-12-25)

The install page's fetch command copies as it reads

### Fixed
- On the team install page the command that fetches a release held a written `\n` between its two halves, in what was shown and in what "Copy" gave, so a shell would have refused it. It is two lines now.

### Checks
- `npm run typecheck`, `npm test` and `npm run build` pass, and the built page holds the command on two lines. The command itself was not run: there is no release for it to fetch.

## v0.1.14 (2026-12-25)

Search engines read every page, without running scripts

### Added
- Every page is pre-rendered to HTML at build time, with its content in it. Before, the file held only the loader.
- Per page: title, description, canonical address, Open Graph and Twitter tags with a preview picture, and structured data (organization, site, page; article and breadcrumb on docs pages).
- `sitemap.xml` with the day each page changed, `robots.txt`, raster icons, a breadcrumb on docs pages and docs links in the footer.
- After a publish, the workflow tells Bing and the other IndexNow search engines which addresses there are.

### Changed
- The home page is titled "RepoMemo: private search for your code, docs and notes".
- The headline reads as one phrase to search engines; the changing words are only drawn.
- The made-up content in the drawings of the app is marked not to be quoted in search results.
- Both tabs' commands are in the page, the unchosen one hidden.
- Without scripts, the loader no longer covers the page.

### Checks
- `npm run typecheck`, `npm test` and `npm run build` pass; the build stops if a page does not have exactly one `<h1>`. In headless Edge on the built files: every address opens without errors, moving between pages does not reload, the dark theme and tabs work, and the pages read with scripts off.
- Not run: the Pages workflow and its IndexNow step, a search engine's own validators, Firefox or Safari.

## v0.1.13 (2026-12-23)

Documentation pages for running RepoMemo for a team

### Added
- Documentation at `/docs/`, written from the main repository's guides at 0.13.7: overview, requirements, team install, HTTPS and load balancing, scaling and sizing, how to run it, people and access, troubleshooting.
- Diagrams of the path a request takes, numbered steps, tables, measured search times and commands to copy. A sidebar lists the pages and, on wide screens, each page's sections.
- Addresses without reloading the page. The build writes every documentation page as its own file, and `404.html` for any other address.

### Changed
- The top bar has "Docs" in place of "Guide", and "For a team" leads to the install page instead of GitHub.
- The site now expects to be served at the root of its domain.

### Checks
- `npm run typecheck`, `npm test` (two new tests for the pages and their links) and `vite build` pass. In headless Edge on the built files: every page at 1440 and 390 pixels without sideways scrolling or errors, the links between them, back, places on a page, and an unknown address.
- Not run: the Pages workflow, the pages by hand in Firefox or Safari, and none of the server commands the pages show.

## v0.1.12 (2026-12-23)

System cards match the other cards

### Changed
- The download cards for each system have no borders and are built like the step cards, with the logo on an inner panel.
- macOS and Linux say "Coming soon" instead of "Not yet".

### Checks
- `npm run typecheck` and `npm test` pass. In headless Edge: light and dark at 1440 pixels, light at 390, and the README's sample release built aside.
- Not run: the Pages workflow, and the page by hand in Firefox or Safari.

## v0.1.11 (2026-12-23)

The hero lines stay put, and logo hover is plain

### Changed
- The lines behind the hero no longer lag behind the page: they scroll with the hero like everything else in it.
- Over a system's download card only its logo changes, getting brighter. The glow, the enlargement and the border changes are gone.

### Checks
- `npm run typecheck` and `npm test` pass. In headless Edge: the lines have no movement of their own after scrolling, and the hover in both themes.
- Not run: `vite build`, the Pages workflow, and the page by hand in Firefox or Safari.

## v0.1.10 (2026-12-23)

Content eases in, and system logos light up on hover

### Added
- Headings, cards and the app picture fade and rise in the first time they are scrolled to. Not with reduced motion or in print.
- Over a system's download card its logo lights up.

### Changed
- Only the lines behind the hero still lag behind the page. The browser now ties them to the scroll, and their fade stays in place; a browser without scroll timelines leaves them still.
- Windows, macOS and Linux use the icons of the page's icon set again.

### Removed
- The parallax on the app picture, the step drawings and the logos, and the Devicon files.

### Checks
- `npm run typecheck` and `npm test` pass; `vite build` to a folder outside the repository works and behaves the same. In headless Edge: the fades, the lines, the logo hover in both themes, and reduced motion at 390 pixels wide.
- Not run: the Pages workflow, and the page by hand in Firefox or Safari.

## v0.1.9 (2026-12-23)

The hero shows the app as it looks, with real system logos

### Changed
- The picture in the hero is drawn after the app: its top bar, workspace rail, tabs and the Retrieval page, with made-up content.
- Windows, macOS and Linux show their own logos, taken from Devicon (MIT, license in `public/os`).

### Checks
- `npm run typecheck` and `npm test` pass; `vite build` to a folder outside the repository works. In headless Edge: light and dark at 1440 pixels and light at 390, no script errors, no sideways scrolling.
- The picture was compared with the app's source, not with a running copy of the app.
- Not run: the Pages workflow, and the page by hand in Firefox or Safari.

## v0.1.8 (2026-12-23)

The page glides between sections, and downloads stand out

### Added
- Links in the top bar scroll smoothly to their section, with a new "How it works" link.
- Parallax: the lines behind the hero, the app window, the step drawings and the system logos move at their own pace while scrolling. With reduced motion nothing moves and links jump.

### Changed
- The order is now the hero, the three steps, the downloads, then "Everything stays traceable".
- Each system has its own download card with a large logo. A system with files takes the whole row.

### Checks
- `npm run typecheck` and `npm test` pass. In headless Edge: the order, each link's scroll, the movement and reduced motion, at 1440 and 390 pixels wide, and the README's sample release built aside.
- Not run: the Pages workflow, and the page by hand in Firefox or Safari.

## v0.1.7 (2026-12-23)

Steps are drawn, and the top bar stays

### Added
- A larger drawing for each of the three steps.

### Changed
- The top bar stays on screen while the page scrolls.
- The pattern behind the hero is two ribbons of curved lines instead of a square grid.

### Fixed
- A phrase leaving the headline no longer passes over "Your".

### Checks
- `npm run typecheck` and `npm test` pass. In headless Edge against the dev server: both themes at 1440 pixels and the light theme at 390, the top bar after scrolling, and no sideways scrolling or script errors.
- Not run: a build, the Pages workflow.

## v0.1.6 (2026-12-22)

The rolling headline keeps its words whole

### Fixed
- A phrase in the headline is no longer cut at its sides while it rolls in, and there is no wide gap after "Your".

### Changed
- The pattern behind the hero is a dim grid of lines instead of dots.

### Checks
- `npm run typecheck` and `npm test` pass. In headless Edge in real time, all five phrases at rest sit one space after "Your" and centred; frames were looked at mid-roll, and in both themes.
- Not run: a build, the Pages workflow.

## v0.1.5 (2026-12-22)

The headline rolls through what you can keep

### Changed
- "Technical knowledge" in the headline now rolls up to other phrases: git repositories, design decisions, runbooks and notes, documents and PDFs. With reduced motion it stays as it was.
- The logo in the top bar is bigger.

### Removed
- The large logomark at the top of the page. The logo animation while loading stays.

### Checks
- `npm run typecheck`, `npm test` and a build pass. Still frames of several phrases were looked at in headless Edge, at 1440 and 500 pixels wide.
- Not run: the Pages workflow, and the rolling movement watched in a browser.

## v0.1.4 (2026-12-22)

The logo animation plays while the page loads

### Changed
- The logo animation is now the loading screen. It stays until the mark is whole, about two seconds, also on a fast connection. With reduced motion it goes at once.
- The logomark at the top of the page stands still and is much bigger.

### Removed
- The "Open source. Runs on your computer." label and the "An illustration with example content." line.

### Checks
- `npm run typecheck`, `npm test` and a build pass. Looked at in headless Edge: one frame of the loader, and the page after it at 1440 and 500 pixels wide.
- Not run: the Pages workflow, and the loader played through in a browser, in the dark theme or with reduced motion.

## v0.1.3 (2026-12-22)

The logo builds itself above a dotted hero

### Added
- The app's loader animation at the top of the page: the logo assembles, holds and starts again. With reduced motion it is the finished mark.
- A light grey dot pattern behind the hero.

### Checks
- `npm run typecheck`, `npm test` and a build pass. Looked at in headless Edge: one frame of the animation, and the still mark in the light theme at 1440 pixels and the dark theme at 500.
- Not run: the Pages workflow, and the animation played through in a browser.

## v0.1.2 (2026-12-22)

The page shows what RepoMemo does in pictures

### Added
- An illustration of an answer beside the lines it cites, the kinds of files you can put in, four feature tiles (search, local models, memory cards, privacy) and three steps from install to first answer.

### Changed
- The page is wider (1200 pixels instead of 960), and its icons are filled.
- Before a first release, the three systems sit side by side. With one, the file check and the commands do.

### Checks
- `npm run typecheck`, `npm test` and a build pass. Looked at in headless Edge: the light theme at 1440 and 500 pixels wide, and the dark theme with the README's sample release at 1440.
- Not run: the Pages workflow, and the copy buttons and file check by hand.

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
