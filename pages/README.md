# TariON GitHub Pages preview

Use Node 26 and Chrome. From the repository root run

```sh
npm ci --prefix core
npm run build:pages
npm run test:pages
node core/pages-browser.mjs
```

The Pages build reuses build.ts and the Express renderers with a fresh in-memory seed catalog. The local server and Astro scripts remain available. The export excludes live database edits, uploads, admin tools and sales storage. Contact and demo forms copy a local draft. Live submissions and administration require the existing backend.

Each local build creates a fresh directory under .pages-build. The latest file contains its absolute path. Mount its site subdirectory at /tarionlab/ for local previews. The browser test does this automatically.

On the GitHub runner the workflow creates a new dist directory, copies only the generated site into it and runs both Pages checks against dist. It fails if dist already exists. Only dist is uploaded. Local builds leave the existing server's dist directory untouched.

Select GitHub Actions as the repository Pages source before pushing this workflow to main. Every push to main, including the first one containing this workflow, starts deployment. Manual runs of Deploy TariON Core Website also publish after checks pass. Use the local commands above for validation without publication. The target is https://torikul33.github.io/tarionlab/.
