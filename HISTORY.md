# Changelog


## 4.1.4 (2026-12-29)

### Fixed

* Keep scroll-reveal content available to assistive tools. [Luis Alejandro Martínez Faneyth]

* Improve agent discovery and report search outages. [Luis Alejandro Martínez Faneyth]


### Removed

* Retire Agoras and Clamoris pages from this site. [Luis Alejandro Martínez Faneyth]


## 4.1.3 (2026-12-27)

### Fixed

* Preserve canonical links on Markdown responses. [Luis Alejandro Martínez Faneyth]


## 4.1.2 (2026-12-27)

### Added

* Set browser security and discovery headers. [Luis Alejandro Martínez Faneyth]


### Fixed

* Avoid prefetching the contact page. [Luis Alejandro Martínez Faneyth]


### Other


## 4.1.1 (2026-12-21)

### Changed

* Reduce homepage animation vertex work. [Luis Alejandro Martínez Faneyth]


## 4.1.0 (2026-12-20)

### Added

* Show consent-aware ads on the blog. [Luis Alejandro Martínez Faneyth]


### Changed

* Batch homepage glyph rendering and simplify branding. [Luis Alejandro Martínez Faneyth]


## 4.0.14 (2026-12-20)

### Added

* Illustrate the work behind each case study. [Luis Alejandro Martínez Faneyth]


### Changed

* Organize blog topics and preserve their legacy URLs. [Luis Alejandro Martínez Faneyth]


## 4.0.13 (2026-12-20)

### Changed

* Unify arrows across site links and controls. [Luis Alejandro Martínez Faneyth]


### Fixed

* Redirect the renamed cybersecurity blog category. [Luis Alejandro Martínez Faneyth]


## 4.0.12 (2026-12-20)

### Fixed

* Restore a blog article URL and redirect the legacy Markdown category. [Luis Alejandro Martínez Faneyth]


## 4.0.11 (2026-12-19)

### Changed

* Update cookie consent and the Soleit case study. [Luis Alejandro Martínez Faneyth]


## 4.0.10 (2026-12-17)

### Other

* Feat(agent-readiness): add ard.json, agents.txt, terms-of-use.md, and .well-known/sitemap.json. [Luis Alejandro Martínez Faneyth]


## 4.0.9 (2026-12-17)

### Other

* Feat(seo): split (en)/(es) root layouts, add case study JSON-LD, deduplicate WorkArtwork, and harden metadata. [Luis Alejandro Martínez Faneyth]


## 4.0.8 (2026-12-16)

### Other

* Fix(seo): keep existing jsonLd script line unchanged for semgrep baseline. [Luis Alejandro Martínez Faneyth]

* Fix(seo): emit BreadcrumbList in combined JSON-LD @graph. [Luis Alejandro Martínez Faneyth]

* Style: format changed files with prettier. [Luis Alejandro Martínez Faneyth]

* Feat(seo): optimize blog titles, add BreadcrumbList, related posts, category redirect, and llms.txt guides. [Luis Alejandro Martínez Faneyth]

* Fix(seo): cap shared meta descriptions at the length limit. [Luis Alejandro Martínez Faneyth]

* Fix(blog): render exactly one h1 per post page. [Luis Alejandro Martínez Faneyth]

* Fix(blog): redirect retired topic and post URLs linked from posts. [Luis Alejandro Martínez Faneyth]

* Fix(blog): normalize article heading levels. [Luis Alejandro Martínez Faneyth]

* Fix(seo): stop the portfolio description echoing the title brand. [Luis Alejandro Martínez Faneyth]

* Fix(seo): cap shared page titles at the length limit. [Luis Alejandro Martínez Faneyth]

* Fix(seo): extend shared meta descriptions to the minimum length. [Luis Alejandro Martínez Faneyth]


## 4.0.7 (2026-12-10)

### Changed

* Merge selected work into one portfolio grid, drop the carousel. [Luis Alejandro Martínez Faneyth]


### Fixed

* Escape blog JSON-LD so article text cannot close the script tag. [Luis Alejandro Martínez Faneyth]


### Other

* Fix(blog): skip the archive outage assertion in keyless builds. [Luis Alejandro Martínez Faneyth]

* Fix(api): return empty shapes when Cosmic credentials are absent. [Luis Alejandro Martínez Faneyth]

* Fix(a11y): give the command palette search field an accessible name. [Luis Alejandro Martínez Faneyth]


## 4.0.6 (2026-12-07)

### Added

* Serve the domain-verification token at the root. [Luis Alejandro Martínez Faneyth]


### Other


## 4.0.5 (2026-11-30)

### Fixed

* Point the conflict nudge and maintainer docs at Winston. [Luis Alejandro Martínez Faneyth]

* Tag the cached sitemap so a publish can purge it. [Luis Alejandro Martínez Faneyth]


### Removed

* Remove the retired maintenance workflows. [LuisAlejandro]


### Other

* Fix(deps): resolve @hono/node-server to 2.0.12 in lockfile. [Cursor Agent]


## 4.0.4 (2026-11-26)

### Added

* Refresh a post's cache when Postiz publishes it. [Luis Alejandro Martínez Faneyth]


## 4.0.3 (2026-11-25)

### Fixed

* Keep npm ci from dirtying the tree. [Luis Alejandro Martínez Faneyth]

* Resolve relative metadata against the canonical origin. [Luis Alejandro Martínez Faneyth]

* Accept a bearer token on the revalidate route. [Luis Alejandro Martínez Faneyth]

* Send the fb tags Facebook actually reads. [Luis Alejandro Martínez Faneyth]


## 4.0.2 (2026-11-20)

### Added

* An ink-and-paper social card for link previews. [Luis Alejandro Martínez Faneyth]


### Changed

* Draw the favicons and tiles in ink and paper. [Luis Alejandro Martínez Faneyth]

* Share a vortex card, and keep two alternatives. [Luis Alejandro Martínez Faneyth]


### Fixed

* Give every page its own preview, in the site's own colours. [Luis Alejandro Martínez Faneyth]

* One preview image per page, and it is no longer the old banner. [Luis Alejandro Martínez Faneyth]


### Removed

* Retire the gold-era banner. [Luis Alejandro Martínez Faneyth]


## 4.0.1 (2026-11-19)

### Added

* Public policy pages for the Clamoris app. [Luis Alejandro Martínez Faneyth]


### Changed

* Rewrite About page around Shokworks and enterprise history. [Luis Alejandro Martínez Faneyth]

* Refresh portfolio illustrations and case studies. [Luis Alejandro Martínez Faneyth]


## 4.0.0 (2026-11-18)

### Added

* Renew licenses with a daily check-in and a short lease. [Luis Alejandro Martínez Faneyth]

* Generate the desktop verifier constants instead of hand-editing them. [Luis Alejandro Martínez Faneyth]

* Technical collage illustrations for the six newer case studies. [Luis Alejandro Martínez Faneyth]

* Case studies for Tetra, the blog system and Botanas. [Luis Alejandro Martínez Faneyth]

* Mash website, Listen for Work and Agoras in the gallery. [Luis Alejandro Martínez Faneyth]

* Case studies for Mash, Shoky and Whol Master. [Luis Alejandro Martínez Faneyth]

* Magnetic buttons and smooth FAQ rows. [Luis Alejandro Martínez Faneyth]

* Entrance motion after the reference: rise, lines, drawn rules. [Luis Alejandro Martínez Faneyth]

* Add about and privacy pages, and a fuller brief on contact. [Luis Alejandro Martínez Faneyth]

* Search blog posts from the command palette. [Luis Alejandro Martínez Faneyth]

* Hero intro with measuring guides and line rise. [Luis Alejandro Martínez Faneyth]

* Draw the other four project panels in the same register. [Luis Alejandro Martínez Faneyth]

* Home route metadata, dark theme-color, and updated LLM corpus. [Luis Alejandro Martínez Faneyth]

* Section 05: Latest published blog entries with on-demand revalidation. [Luis Alejandro Martínez Faneyth]

* Numbered home sections: metrics, work, services, FAQ, and CTA. [Luis Alejandro Martínez Faneyth]

* Editorial hero section with typed headline and reactive terrain canvas. [Luis Alejandro Martínez Faneyth]

* Smooth scroll and reveal motion helpers for the redesign. [Luis Alejandro Martínez Faneyth]

* Accessible command palette with keyboard shortcut. [Luis Alejandro Martínez Faneyth]

* Site header, mobile navigation, and footer for the redesign. [Luis Alejandro Martínez Faneyth]

* Dark design foundation and site shell for the redesign. [Luis Alejandro Martínez Faneyth]

* Offline activation page for Wholmaster licenses. [Luis Alejandro Martínez Faneyth]

* Issue Wholmaster licenses with Ed25519 keys and seat-counted activation. [Luis Alejandro Martínez Faneyth]

* Dynamic OpenGraph images and FAQ metadata projection for blog posts. [Luis Alejandro Martínez Faneyth]

* Render FAQPage JSON-LD and visible FAQ section for blog posts. [Luis Alejandro Martínez Faneyth]

* Design system overview. [Luis Alejandro Martínez Faneyth]

* Unpublished TikTok video GET prefix. [Luis Alejandro Martínez Faneyth]


### Changed

* Serve Geist from the repository instead of Google Fonts. [Luis Alejandro Martínez Faneyth]

* Document only the system the site renders. [Luis Alejandro Martínez Faneyth]

* Document the work sheet, the pinned stage and the archive's filmstrip. [Luis Alejandro Martínez Faneyth]

* Point Agoras documentation links at agoras.dev. [Luis Alejandro Martínez Faneyth]

* Cache HTML for 24h at the CDN layer. [Luis Alejandro Martínez Faneyth]

* Lead the case-study results with the ratio the numbers prove. [Luis Alejandro Martínez Faneyth]

* Lead the work sections with the six newest case studies. [Luis Alejandro Martínez Faneyth]

* Turn the project index into a ghosted filmstrip. [Luis Alejandro Martínez Faneyth]

* Show the about portrait's mark as a static draft. [Luis Alejandro Martínez Faneyth]

* Put the face mark in the about portrait frame. [Luis Alejandro Martínez Faneyth]

* One arrow: glyph by destination, three sizes, one motion each. [Luis Alejandro Martínez Faneyth]

* Fold the ten small projects into an expanding archive. [Luis Alejandro Martínez Faneyth]

* Light work-grid cells with a left-to-right ink curtain. [Luis Alejandro Martínez Faneyth]

* Hold the work-grid objects still; play only their insides. [Luis Alejandro Martínez Faneyth]

* Crowd the work-grid drawings and drop their figures. [Luis Alejandro Martínez Faneyth]

* Checker the work grid, enlarge its drawings, fix the tape. [Luis Alejandro Martínez Faneyth]

* Lay the home work grid out as a 3 × 2 sheet. [Luis Alejandro Martínez Faneyth]

* Move the case-study stage to the portfolio; grid on home. [Luis Alejandro Martínez Faneyth]

* Give every inner page the same frame. [Luis Alejandro Martínez Faneyth]

* Rebuild the about page on the reference's layout. [Luis Alejandro Martínez Faneyth]

* Rebuild the contact page on the reference's layout. [Luis Alejandro Martínez Faneyth]

* Close the deferred list: accents, shared links, artwork, agent search. [Luis Alejandro Martínez Faneyth]

* Finish the redesign: contact, app pages, and site chrome. [Luis Alejandro Martínez Faneyth]

* Read the case studies as dossier pages, not parallax scenes. [Luis Alejandro Martínez Faneyth]

* Align project tags left and finish the portfolio notes. [Luis Alejandro Martínez Faneyth]

* Redesign the portfolio as a project archive with per-project pages. [Luis Alejandro Martínez Faneyth]

* Remove Disqus preconnect, lightbox CSS and dead blog utilities. [Luis Alejandro Martínez Faneyth]

* Modernize blog post social share cards with the new design palette. [Luis Alejandro Martínez Faneyth]

* Rebuild the post page as a clean reading layout. [Luis Alejandro Martínez Faneyth]

* Move blog topic archives onto the new site shell. [Luis Alejandro Martínez Faneyth]

* Rebuild the blog index as a live, year-grouped archive. [Luis Alejandro Martínez Faneyth]

* Complete the remaining work-slide illustrations. [Luis Alejandro Martínez Faneyth]

* Illustrate the CI/CD work slide as a release story. [Luis Alejandro Martínez Faneyth]

* Rebalance the wide Expedia illustration. [Luis Alejandro Martínez Faneyth]

* Spread the work stage across the full width with the title centred. [Luis Alejandro Martínez Faneyth]

* Redraw the Expedia panel as solid objects with a scroll story. [Luis Alejandro Martínez Faneyth]

* Transparent header band, and a sample collage for the first project. [Luis Alejandro Martínez Faneyth]

* Rebuild the hero vortex as a faithful WebGL reproduction. [Luis Alejandro Martínez Faneyth]

* Light theme, crimson accent, vortex hero and plotted mark. [Luis Alejandro Martínez Faneyth]

* Consolidate nav and CTA definitions, adopt the token scale, refresh agent copy. [Luis Alejandro Martínez Faneyth]

* Mark Spanish blog content and drop the X Aggregator app. [Luis Alejandro Martínez Faneyth]


### Fixed

* Pin ESLint 9 and keep it out of the working directories. [Luis Alejandro Martínez Faneyth]

* Run the production build inside the container. [Luis Alejandro Martínez Faneyth]

* Keep the formatter out of the working directories. [Luis Alejandro Martínez Faneyth]

* Point discovery copy at the eleven case studies. [Luis Alejandro Martínez Faneyth]

* Six things the small and mid widths got wrong. [Luis Alejandro Martínez Faneyth]

* Reconcile the lockfile with the redesign's dependencies. [Luis Alejandro Martínez Faneyth]

* Keep agent-skills index hash in sync with SKILL.md. [Luis Alejandro Martínez Faneyth]

* Wrap the blog's topic pills inside the page. [Luis Alejandro Martínez Faneyth]

* Let the about portrait's mark plot where it can be seen. [Luis Alejandro Martínez Faneyth]

* Keep split headlines on their real lines inside flex headings. [Luis Alejandro Martínez Faneyth]

* Balance the work-grid drawings in their cells. [Luis Alejandro Martínez Faneyth]

* Credit the author as Luis Alejandro Martínez. [Luis Alejandro Martínez Faneyth]

* Restore the metadata the redesign had dropped. [Luis Alejandro Martínez Faneyth]

* Blog QA pass: cached archive, real types, reachable controls. [Luis Alejandro Martínez Faneyth]

* Close the final QA findings for the redesign. [Luis Alejandro Martínez Faneyth]

* Fill the hero with the vortex and reveal the next section through it. [Luis Alejandro Martínez Faneyth]

* Match the home page to the reference design. [Luis Alejandro Martínez Faneyth]

* Overlay scroll containment, hero layout stability, and cache invalidation. [Luis Alejandro Martínez Faneyth]

* Sitemap accuracy and structured data identity. [Luis Alejandro Martínez Faneyth]


### Removed

* Cut the dead code and dependencies the redesign left behind. [Luis Alejandro Martínez Faneyth]

* Drop the last two unreferenced components of the old era. [Luis Alejandro Martínez Faneyth]

* Remove the gold-era components, palette and fonts. [Luis Alejandro Martínez Faneyth]

* Remove Accept-based markdown negotiation. [Luis Alejandro Martínez Faneyth]

* Remove the Wholmaster licence endpoints. [Luis Alejandro Martínez Faneyth]

* Remove the legacy Wholmaster activation endpoints. [Luis Alejandro Martínez Faneyth]

* Remove the AdSense loader: no ad unit is left to serve. [Luis Alejandro Martínez Faneyth]

* Retire legacy blog components, AdSense banners, Disqus and unused CSS. [Luis Alejandro Martínez Faneyth]

* Gold-era home parts; move the 404 page onto the new shell. [Luis Alejandro Martínez Faneyth]

* Remove public TikTok /files/videos host. [Luis Alejandro Martínez Faneyth]

* Stop automatic pull request merges. [Luis Alejandro Martínez Faneyth]


### Other

* Fix(ci): clear .next before Docker production build (Turbopack font cache) [Cursor Agent]

* Fix(ci): sync package-lock.json with googleapis@175.0.0. [Cursor Agent]

* Update. [Luis Alejandro Martínez Faneyth]

* Chore: ignore .vscode directory. [Luis Alejandro Martínez Faneyth]


## 3.2.11 (2026-08-25)

### Added

* Schedule Actions cache purge every 3 days. [Luis Alejandro Martínez Faneyth]

* Document gitchangelog commit tags and fix HISTORY.md release notes awk. [Luis Alejandro Martínez Faneyth]


### Changed

* Use default Next and TypeScript 6 for local builds. [Luis Alejandro Martínez Faneyth]

* Present Agoras as a product on the listing page. [Luis Alejandro Martínez Faneyth]


### Fixed

* Ignore Next.js notFound signals in Sentry. [Luis Alejandro Martínez Faneyth]

* Retry transient GitHub API errors in PR auto-merge. [Luis Alejandro Martínez Faneyth]

* Use top-level getOctokit in pr-auto-merge updateBranch step. [Luis Alejandro Martínez Faneyth]


### Other

* Docs: note secret-free smoke-test surfaces in cloud instructions. [Cursor Agent]

* Improving cache rules. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Removing yarn leftovers. [Luis Alejandro Martínez Faneyth]

* Upgrade PR auto-merge to SHA-bound native-first controller. [Luis Alejandro Martínez Faneyth]

* Fix: make ESLint 10 compatible with eslint-config-next. [Cursor Agent]

* Fix: enable TypeScript 7 side-by-side with TS6 for Next.js and ESLint. [Cursor Agent]

* Fix(deps): use TypeScript 7 side-by-side with TS6 for Next.js and ESLint. [Cursor Agent]

* Fix: replace deluser/delgroup with userdel/groupdel in Dockerfiles. [Luis Alejandro Martínez Faneyth]

* Chore: apply rosey-maintainer fleet sync. [Luis Alejandro Martínez Faneyth]


## 3.2.10 (2026-07-13)

### Other

* Fixing bugs. [Luis Alejandro Martínez Faneyth]

* Chore: clean up eslint config rules. [Luis Alejandro Martínez Faneyth]

* Fix: pin eslint to ^9.28.0 for plugin ecosystem compatibility. [Luis Alejandro Martínez Faneyth]

* Style: prettier formatting. [Luis Alejandro Martínez Faneyth]

* Fix: upgrade Docker Node 20 to 22 for ESLint 10 compat. [Luis Alejandro Martínez Faneyth]

* Chore: update next-env.d.ts (auto-generated) [Luis Alejandro Martínez Faneyth]

* Fix: increase Node.js heap size in Docker for build. [Luis Alejandro Martínez Faneyth]

* Chore: apply rosey-maintainer fleet sync. [Luis Alejandro Martínez Faneyth]

* Fix: add updateBranch fallback to auto-merge workflow. [Luis Alejandro Martínez Faneyth]

* Fix: migrate tsconfig for TypeScript 6.0 compatibility. [Cursor Agent]

* Fix: skip auto-merge for draft pull requests. [Luis Alejandro Martínez Faneyth]

* Chore: update gitignore for Rosey agentic env. [Luis Alejandro Martínez Faneyth]

* Fix: redesign homepage content sections (V2 design) [Luis Alejandro Martínez Faneyth]

* Chore: maintainer sync follow-ups for env and Makefile. [Luis Alejandro Martínez Faneyth]

* Chore: sync maintainer ops from rosey-maintainer-sync. [Luis Alejandro Martínez Faneyth]

* Add .npmrc legacy-peer-deps for npm ci in CI. [Luis Alejandro Martínez Faneyth]

* Chore: add CI npm cache restore and standardize on npm. [Luis Alejandro Martínez Faneyth]

* Chore: sync maintainer ops from fleet-wide rosey-maintainer-sync. [Luis Alejandro Martínez Faneyth]


## 3.2.9 (2026-06-28)

### Other

* Fix postinstall for Docker CI browserslist update. [Luis Alejandro Martínez Faneyth]

* Improving build system. [Luis Alejandro Martínez Faneyth]


## 3.2.8 (2026-06-28)

### Other

* Fix Spanish copy and grammar in X Aggregator. [Luis Alejandro Martínez Faneyth]


## 3.2.7 (2026-06-28)

### Other

* Add X Aggregator utility and fix MCP server-card version. [Luis Alejandro Martínez Faneyth]


## 3.2.6 (2026-06-28)

### Other

* Serve MCP server card from static prebuild artifact. [Luis Alejandro Martínez Faneyth]


## 3.2.5 (2026-06-27)

### Other

* Improving mcp data. [Luis Alejandro Martínez Faneyth]


## 3.2.4 (2026-06-27)

### Other

* Improving mcp robustness. [Luis Alejandro Martínez Faneyth]

* Fix: pin sharp 0.35.2 via yarn resolutions for next.js compatibility. [Cursor Agent]


## 3.2.3 (2026-06-24)

### Other

* Chore: apply prettier formatting to workflow files. [Luis Alejandro Martínez Faneyth]

* Chore: sync maintainer workflows and fix release CI bootstrap. [Luis Alejandro Martínez Faneyth]


## 3.2.2 (2026-06-24)

### Other

* Improving cloudflare cache. [Luis Alejandro Martínez Faneyth]

* Chore: sync maintainer release preflight and ops tooling. [Luis Alejandro Martínez Faneyth]


## 3.2.1 (2026-06-24)

### Other

* Format eslint.config.mjs with Prettier. [Luis Alejandro Martínez Faneyth]

* Fixing lint errors. [Luis Alejandro Martínez Faneyth]

* Improving cloudflare cache. [Luis Alejandro Martínez Faneyth]


## 3.2.0 (2026-06-24)

### Other

* Chore: apply prettier formatting across repo. [Luis Alejandro Martínez Faneyth]

* Fix: replace removed next lint with eslint for Next.js 16. [Luis Alejandro Martínez Faneyth]

* Chore: export BASH_ENV in Makefile for bash recipe env. [Luis Alejandro Martínez Faneyth]

* Fix: one-line post_bump_commands for bumpversion compatibility. [Luis Alejandro Martínez Faneyth]

* Chore: sync maintainer ops and inline post_bump_commands parser. [Luis Alejandro Martínez Faneyth]

* Feat(seo): add cache TTLs, CDN purge, and case study twins. [Luis Alejandro Martínez Faneyth]

* Feat(seo): add markdown twins and AI crawl policy. [Luis Alejandro Martínez Faneyth]

* Feat(seo): add agent discovery and WebMCP interactivity. [Luis Alejandro Martínez Faneyth]

* Fix(seo): add semantic landmarks and accessibility shell. [Luis Alejandro Martínez Faneyth]

* Chore: reassign dev port to 3101; use webpack in Docker dev. [Luis Alejandro Martínez Faneyth]

* Chore: sync maintainer release scripts and CI workflows. [Luis Alejandro Martínez Faneyth]

* Fix(seo): add homepage content for LLM discovery. [Luis Alejandro Martínez Faneyth]

* Fix(seo): defer third-party scripts and tune homepage meta. [Luis Alejandro Martínez Faneyth]

* Chore: maintainer sync toolkit 0.4.3. [Luis Alejandro Martínez Faneyth]

* Fix(ci): allow production build when Cosmic credentials are unavailable. [Cursor Agent]

* Chore: maintainer sync toolkit 0.4.2 — PR CI + auto-merge. [Luis Alejandro Martínez Faneyth]

* Fix(ci): use Docker Compose-safe PROJECT_NAME. [Luis Alejandro Martínez Faneyth]

* Chore: sync PR auto-merge, CodeQL PR gate, and maintainer files from rosey-maintain. [Luis Alejandro Martínez Faneyth]

* Chore: Rosey maintainer fleet sync — release tooling, CI security, preflight. [Luis Alejandro Martínez Faneyth]

* Chore: fleet release parity — gates, dependabot, hotfix removal. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Adding LLM SEO. [Luis Alejandro Martínez Faneyth]

* Apply rosey maintainer fleet sync. [Luis Alejandro Martínez Faneyth]

* Apply rosey maintainer fleet sync. [Luis Alejandro Martínez Faneyth]

* Adding bumpversion config. [Luis Alejandro Martínez Faneyth]

* Improving. [Luis Alejandro Martínez Faneyth]


## 3.1.17 (2026-02-16)

### Other

* Adding wholmaster license endpoints. [Luis Alejandro Martínez Faneyth]


## 3.1.16 (2026-01-25)

### Other

* Improving documentation on tiktok. [Luis Alejandro Martínez Faneyth]


## 3.1.15 (2026-01-25)

### Other

* Finishing agoras for tiktok page. [Luis Alejandro Martínez Faneyth]


## 3.1.14 (2025-12-06)

### Other

* Updating react-player. [Luis Alejandro Martínez Faneyth]


## 3.1.13 (2025-12-06)

### Other

* Updating Next and React. [Luis Alejandro Martínez Faneyth]


## 3.1.12 (2025-11-30)

### Other

* Fixing build. [Luis Alejandro Martínez Faneyth]


## 3.1.11 (2025-11-30)

### Other

* Fixing build. [Luis Alejandro Martínez Faneyth]


## 3.1.10 (2025-11-30)

### Other

* Fixing build. [Luis Alejandro Martínez Faneyth]


## 3.1.9 (2025-11-30)

### Other

* Improving performance. [Luis Alejandro Martínez Faneyth]


## 3.1.8 (2025-11-28)

### Other

* Repositioning ads. [Luis Alejandro Martínez Faneyth]


## 3.1.7 (2025-11-27)

### Other

* Fixing build. [Luis Alejandro Martínez Faneyth]


## 3.1.6 (2025-11-27)

### Other

* Fixing build. [Luis Alejandro Martínez Faneyth]


## 3.1.5 (2025-11-27)

### Other

* Adding more ads. [Luis Alejandro Martínez Faneyth]


## 3.1.4 (2025-11-25)

### Other

* Adding search bar. [Luis Alejandro Martínez Faneyth]


## 3.1.3 (2025-11-15)

### Other

* Adding sentry logging. [Luis Alejandro Martínez Faneyth]


## 3.1.2 (2025-11-14)

### Other

* Disabling telemetry. [Luis Alejandro Martínez Faneyth]

* Fixing wrong package.json. [Luis Alejandro Martínez Faneyth]


## 3.1.1 (2025-11-14)

### Other

* Improving logs. [Luis Alejandro Martínez Faneyth]

* Improving logs. [Luis Alejandro Martínez Faneyth]


## 3.1.0 (2025-11-14)

### Other

* Adding sentry logging. [Luis Alejandro Martínez Faneyth]


## 3.0.13 (2025-11-13)

### Other

* Fixing performance issues. [Luis Alejandro Martínez Faneyth]


## 3.0.12 (2025-07-21)

### Other

* Fixing cache header for blog feeds. [Luis Alejandro Martínez Faneyth]

* Improving cursor rules. [Luis Alejandro Martínez Faneyth]


## 3.0.11 (2025-07-15)

### Changed

* Improving cache rules. [Luis Alejandro Martínez Faneyth]


### Other


## 3.0.10 (2025-07-06)

### Changed

* Changing revalidation policy. [Luis Alejandro Martínez Faneyth]


## 3.0.9 (2025-07-06)

### Changed

* Improving layout. [Luis Alejandro Martínez Faneyth]


## 3.0.8 (2025-07-04)

### Changed

* Addressing le_ors's feedback about font weight being too low. [Luis Alejandro Martínez Faneyth]


## 3.0.7 (2025-07-04)

### Changed

* Replacing react-gsap with the official library. [Luis Alejandro Martínez Faneyth]


## 3.0.6 (2025-07-04)

### Added

* Adding category endpoint. [Luis Alejandro Martínez Faneyth]


### Changed

* Moving adsense banner. [Luis Alejandro Martínez Faneyth]

* Making the adsense banner into a component. [Luis Alejandro Martínez Faneyth]

* Style improvements. [Luis Alejandro Martínez Faneyth]


### Other

* Adding cursor rules. [Luis Alejandro Martínez Faneyth]

* Fixing responsive in the blog. [Luis Alejandro Martínez Faneyth]

* Client side fix. [Luis Alejandro Martínez Faneyth]

* Adding lazy load to blog front page. [Luis Alejandro Martínez Faneyth]


## 3.0.5 (2025-06-28)

### Other

* Improving sitemap detection. [Luis Alejandro Martínez Faneyth]

* Improving blog articles SEO. [Luis Alejandro Martínez Faneyth]


## 3.0.4 (2025-06-27)

### Other

* Adding ads.tx. [Luis Alejandro Martínez Faneyth]


## 3.0.3 (2025-06-27)

### Other

* Fixing soundcloud component. [Luis Alejandro Martínez Faneyth]


## 3.0.2 (2025-06-27)

### Other

* Replacing microdata structured data with json-ld objects. [Luis Alejandro Martínez Faneyth]

* Fixing release script. [Luis Alejandro Martínez Faneyth]


## 3.0.1 (2025-06-23)

### Other

* Adding 404 page. [Luis Alejandro Martínez Faneyth]


## 3.0.0 (2025-06-23)

### Other

* Fixing release script bug. [Luis Alejandro Martínez Faneyth]

* Fixing release script bug. [Luis Alejandro Martínez Faneyth]

* Fixing release script bug. [Luis Alejandro Martínez Faneyth]

* Adding support for google adsense. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Removing styled components. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Starting removal of styles components. [Luis Alejandro Martínez Faneyth]

* Migrating to TS. [Luis Alejandro Martínez Faneyth]

* Migrating to TS. [Luis Alejandro Martínez Faneyth]

* Migrating to TS. [Luis Alejandro Martínez Faneyth]

* Migrating next 12 to 15. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Update. [Luis Alejandro Martínez Faneyth]

* Fixing lint errors. [Luis Alejandro Martínez Faneyth]

* Adding agoras landing page. [Luis Alejandro Martínez Faneyth]


## 2.0.5 (2024-03-11)

### Changed

* Fixing youtube link. [Luis Alejandro Martínez Faneyth]


## 2.0.4 (2024-03-11)

### Changed

* Adding LuisDevelops landing page. [Luis Alejandro Martínez Faneyth]

* Finishing touches. [Luis Alejandro Martínez Faneyth]

* Fixing header getter. [Luis Alejandro Martínez Faneyth]

* Adding twitch endpoint. [Luis Alejandro Martínez Faneyth]

* Updating resume. [Luis Alejandro Martínez Faneyth]


### Other

* Update keepalive.yml. [Luis Alejandro]


## 2.0.3 (2023-09-05)

### Changed

* Cleaning code. [Luis Alejandro Martínez Faneyth]

* Optimizing images. [Luis Alejandro Martínez Faneyth]


### Other


## 2.0.2 (2023-08-26)

### Changed

* Improving mobile version and replacing lambda function for a next endpoint. [Luis Alejandro Martínez Faneyth]

* Fixing miscellaneous bugs. [Luis Alejandro Martínez Faneyth]


### Other


## 2.0.1 (2023-08-20)

### Changed

* Improving mobile version. [Luis Alejandro Martínez Faneyth]

* Updating resume. [Luis Alejandro Martínez Faneyth]

* Adding ignores to dependabot. [Luis Alejandro Martínez Faneyth]


### Fixed

* Fixing eslint errors. [Luis Alejandro Martínez Faneyth]

* Fixing font issue. [Luis Alejandro Martínez Faneyth]


### Other


## 2.0.0 (2023-08-19)

### Changed

* Finishing case studies. [Luis Alejandro Martínez Faneyth]

* Finishing case studies. [Luis Alejandro Martínez Faneyth]

* Finishing case studies. [Luis Alejandro Martínez Faneyth]

* Finishing case studies. [Luis Alejandro Martínez Faneyth]

* Continuing development of case studies. [Luis Alejandro Martínez Faneyth]

* Finishing portfolio. [Luis Alejandro Martínez Faneyth]

* Progressing on blog development. [Luis Alejandro Martínez Faneyth]

* Progressing on case studies. [Luis Alejandro Martínez Faneyth]


### Other

* Updating portfolio. [Luis Alejandro Martínez Faneyth]


## 0.1.1 (2023-07-19)

### Added

* Adding github workflows. [Luis Alejandro Martínez Faneyth]


### Changed

* Removing unnecessary dependency. [Luis Alejandro Martínez Faneyth]

* Adding cosmicjs info to envfile. [Luis Alejandro Martínez Faneyth]

* Updating resume. [Luis Alejandro Martínez Faneyth]


### Fixed

* Fixing github workflow. Updating caniuse db. [Luis Alejandro Martínez Faneyth]


### Other

* Updating portfolio. [Luis Alejandro Martínez Faneyth]


## 0.1.0 (2022-04-27)

### Changed

* Updating version. [Luis Alejandro Martínez Faneyth]

* Fixing resume. [Luis Alejandro Martínez Faneyth]

* Improving readme. [Luis Alejandro Martínez Faneyth]

* Adding resume. [Luis Alejandro Martínez Faneyth]

* Fixing styles. [Luis Alejandro Martínez Faneyth]

* Adding encoding to dependencies. [Luis Alejandro Martínez Faneyth]

* Improving meta info. [Luis Alejandro Martínez Faneyth]

* Updating favicons. [Luis Alejandro Martínez Faneyth]

* Improving portfolio. [Luis Alejandro Martínez Faneyth]

* Developing case studies. [Luis Alejandro Martínez Faneyth]

* Developing case studies. [Luis Alejandro Martínez Faneyth]

* Developing portfolio. [Luis Alejandro Martínez Faneyth]

* Working on homepage animation. [Luis Alejandro Martínez Faneyth]

* Adding old site resources. [Luis Alejandro Martínez Faneyth]


### Fixed

* Fixing build errors. [Luis Alejandro Martínez Faneyth]


### Other

* Initial commit. [Luis Alejandro Martínez Faneyth]

