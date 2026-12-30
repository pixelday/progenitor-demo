# progenitor-demo
Live web demo of Progenitor, at https://progenitor.pixelday.com/. For now it is one placeholder page.

Built with Astro as plain static files and served by a Cloudflare Worker named `progenitor`.
A push to `main` on GitHub builds and deploys it.

```bash
npm ci            # Node 24.22.3, pinned in .nvmrc
npm run dev       # Astro's dev server
npm run build     # writes dist/
npm run preview   # serves dist/ the way Cloudflare does, with the headers
```

- `src/pages/`: the home page.
- `public/_headers`: response headers.
- `wrangler.jsonc`: the Worker and its domain.
