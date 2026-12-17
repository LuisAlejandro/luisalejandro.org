# luisalejandro.org

Current version: 4.0.10

## Made with 💖 and 🍔

![Banner](https://raw.githubusercontent.com/LuisAlejandro/LuisAlejandro/master/images/author-banner.svg)

Personal website and portfolio built with Next.js, TypeScript, and Tailwind CSS. Content is sourced from Cosmic CMS; the site includes a blog, case studies, portfolio pages, and API routes for contact forms, license activation, and integrations.

> Web [luisalejandro.org](https://luisalejandro.org/) · GitHub [@LuisAlejandro](https://github.com/LuisAlejandro) · Twitter [@LuisAlejandro](https://x.com/LuisAlejandro)

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4, Sass
- **Content:** Cosmic CMS (`@cosmicjs/sdk`)
- **Monitoring:** Sentry (`@sentry/nextjs`)
- **Package manager:** npm (`package-lock.json`; Docker and local workflows)
- **Dev image:** `dockershelf/node:22` via `Dockerfile` / `docker-compose.yml`

## Features

- Portfolio, blog, and case-study pages with Cosmic-backed content
- Contact form with reCAPTCHA, AWS SES, Mailchimp, and Google Sheets integrations
- License activation API for the Gymcontrol app
- Disqus comments, analytics, agent discovery surfaces, and on-demand revalidation API routes

## Local development

Copy environment variables and fill in secrets (Cosmic CMS keys are required for content pages):

```bash
cp .env.example .env
```

Build and start the Docker development environment:

```bash
make image
make dependencies
make serve
```

The app runs at [http://localhost:3101](http://localhost:3101).

Use `make console` for a shell inside the app container.

## Commands

| Command             | Description                                      |
| ------------------- | ------------------------------------------------ |
| `make serve`        | Start the Next.js dev server in Docker           |
| `make build`        | Production build inside the container            |
| `make lint`         | Run ESLint (`npm run lint`)                      |
| `make format`       | Run Prettier (`npm run format`)                  |
| `make test`         | Run TypeScript type check (`npm run type-check`) |
| `make console`      | Open a shell in the app container                |
| `make dependencies` | `npm ci` inside the app container                |

Docker lifecycle: `make image`, `make start`, `make stop`, `make down`, `make destroy`, `make cataplum`. See `make help` for release targets.

## Testing and quality

```bash
make lint
make format
make test
```

Release preflight runs `image` → `dependencies` → `build` → `format` → `lint` → `test` via `make release-preflight` before tagging.

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, quality checks, and pull request guidelines.

## CI

Pull requests to `develop` run a Docker build and production build plus a Semgrep **Code Quality** job in `.github/workflows/pr.yml`. Winston PR maintenance approves eligible PRs and arms GitHub auto-merge after **Pull Request** succeeds. A repair push retriggers CI as `pull_request` `synchronize`.

## Releases

Release workflows are documented in `MAINTAINER.md`. Changelog entries are written to `HISTORY.md`.
