# TariON GitHub Pages preview

Use Node 26 and Chrome. From the repository root run

```sh
npm ci
npm ci --prefix core
CORE_FILE=:memory: CORE_DATABASE_URL='' npm run build
npm run build:pages
npm run test:pages
node core/pages-browser.mjs
```

The Pages build reuses build.ts and the Express renderers with a fresh in-memory seed catalog. The local server and Astro scripts remain available. The export excludes live database edits, uploads, admin tools and sales storage. Contact and demo forms copy a local draft. Live submissions and administration require the existing backend.

Each local build creates a fresh directory under .pages-build. The latest file contains its absolute path. Mount its site subdirectory at /tarionlab/ for local previews. The browser test does this automatically.

The deploy.yml workflow verifies Astro's dist/index.html and moves the Astro output to the runner's temporary directory. It then stages the complete Pages export in a fresh dist directory, tests it and uploads only dist. Locally, the Astro build writes dist while build:pages uses .pages-build.

Select GitHub Actions as the repository Pages source before pushing this workflow to main. Every push to main, including the first one containing this workflow, starts deployment. Manual runs of Deploy TariON Core Website also publish after checks pass. Use the local commands above for validation without publication. The target is https://torikul33.github.io/tarionlab/.
