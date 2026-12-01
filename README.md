# Deb Bunhor | DevOps Engineer Portfolio

A small, static, dark-by-default portfolio built with Next.js (App Router),
TypeScript, and Tailwind CSS. It exports to plain HTML, CSS, and JavaScript and
is served by Nginx from a multi-stage Docker image. There is no backend,
database, API route, or authentication.

## Features

- Sections: Home, About, Skills, Projects, Experience ("What I do"),
  Certificates, Contact, Footer
- Dark theme by default with a light/dark toggle (saved in `localStorage`, no
  flash on load)
- All content lives in one file: `src/data/portfolio.ts`
- Responsive navigation with a mobile menu, scroll-to-top button, skip link,
  and visible focus states
- Smooth scrolling (off for `prefers-reduced-motion`), SEO and Open Graph
  metadata, SVG favicon, and custom 404
- Copy-email button appears only when an email is configured
- Docker (Node build, Nginx runtime), GitHub Actions CI, and optional GitHub
  Pages deployment

## Technologies

Next.js 15, React 19, TypeScript, Tailwind CSS 4, Lucide React, ESLint, Docker,
Nginx, and GitHub Actions.

## Local development

Requires Node.js 20+ (22 recommended).

```bash
npm install
npm run dev
```

`npm install` creates or updates `package-lock.json`; commit it because CI and
Docker use it. The development server runs at <http://localhost:3000>.

## Customize

Edit **`src/data/portfolio.ts`** to customize your name, title, intro, About
text, skills, projects, certificates, availability badge, `email`, `githubUrl`,
`phone`, `linkedinUrl`, `facebookUrl`, `tiktokUrl`, `instagramUrl`,
`telegramUrl`, `twitterUrl`, and `youtubeUrl`. The home-page social icons are
shown when their URLs are empty but become links once a profile URL is set.

- Replace every `your-username` placeholder.
- Leave `email` as `""` until you want to publish an address. Setting it enables
  the mailto and copy buttons.
- The home hero uses `public/images/profile-deb-bunhor.jpg`, configured by
  `profileImage` in `src/data/portfolio.ts`. To change it, add an image under
  `public/images/` and update `profileImage` to its URL path (omit `public/`).
  The circular frame crops the image; an empty path shows initials instead.
- Set a project's `repo` to `""` to hide its link; add `demo` for a live demo.
- Replace the clearly labeled sample entry in `certificates` with real
  certificate details. Put its preview image and certificate file (PDF or
  image) in `public/certificates/`, then set `image` and `file` to their paths.
  For example, use `/certificates/cloud-cert.png` and
  `/certificates/cloud-cert.pdf`. Add `credentialUrl` if the issuer provides a
  verification page. Remove `isSample` for real credentials.
- Skills, projects, and services are examples, not verified claims. Edit or
  delete anything that doesn't apply.
- Change the favicon in `src/app/icon.svg`. Put images in `public/images/`.

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your real
URL for correct SEO metadata.

## Production build

```bash
npm run lint
npm run typecheck
npm run build
npx serve out
```

The static site is written to `out/`. Run `npx serve out` to preview it locally.

## Docker

```bash
docker build -t deb-bunhor-portfolio .
docker run -d -p 8080:80 --name portfolio deb-bunhor-portfolio
```

Open <http://localhost:8080> to view the site. Stop and remove the container
with:

```bash
docker stop portfolio
docker rm portfolio
```

- Nginx serves the export with gzip, long-lived caching for `/_next/static/`,
  security headers, and a `/healthz` endpoint.
- There is intentionally **no SPA fallback**: unknown URLs return the exported
  `404.html`.
- Nginx worker processes run as the unprivileged `nginx` user; the master
  process stays root so it can bind port 80.
- To bake in a public URL, build with:

  ```bash
  docker build --build-arg NEXT_PUBLIC_SITE_URL=https://example.com \
    -t deb-bunhor-portfolio .
  ```

## GitHub Actions

- `.github/workflows/ci.yml` runs on pushes and pull requests to `main`. It
  installs dependencies with `npm ci`, runs ESLint and `tsc --noEmit`, builds
  the site and Docker image (using the GHA layer cache), and smoke-tests the
  container. Successful pushes to `main` also publish
  `docker.io/<username>/deb-bunhor-portfolio` with `latest` and commit-SHA tags;
  pull requests do not publish.
- To enable Docker Hub publishing, create the `deb-bunhor-portfolio` repository
  on Docker Hub and add `DOCKERHUB_USERNAME` and a Docker Hub access token as
  repository **Actions secrets** under **Settings > Secrets and variables >
  Actions**. The token needs write access to the repository.
- `.github/workflows/deploy-pages.yml` optionally deploys to GitHub Pages.
  In your repository, open **Settings > Pages > Source: GitHub Actions**, then
  run the workflow from the **Actions** tab. It sets the base path to
  `/<repo-name>` automatically. For a custom domain or a `<user>.github.io`
  repository, remove the `NEXT_PUBLIC_BASE_PATH` line.
- To run the published image, pull
  `docker.io/<username>/deb-bunhor-portfolio:latest` and run it on any host.
  Alternatively, upload `out/` to any static host.

## Screenshots

_Add screenshots here, for example `docs/screenshot-dark.png` and
`docs/screenshot-light.png`._

## Structure

```text
.
├── .github/workflows/{ci.yml,deploy-pages.yml}
├── public/images/
├── public/certificates/
├── src/
│   ├── app/{layout.tsx,page.tsx,not-found.tsx,globals.css,icon.svg}
│   ├── components/{Navbar,Hero,About,Skills,Projects,Experience,Certificates,Contact,Footer,Section,ThemeToggle,ScrollTop,CopyEmail,Icons}.tsx
│   └── data/portfolio.ts
├── Dockerfile
├── .dockerignore
├── nginx.conf
├── security-headers.inc
├── next.config.ts
├── eslint.config.mjs
├── postcss.config.mjs
├── tsconfig.json
├── package.json
├── .env.example
├── .gitignore
└── README.md
```
