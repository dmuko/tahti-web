# tahti.today

The website of [Tahti](https://tahti.today), a calm, native daily planner for Mac, iPhone and iPad, made by dmuko. Tahti was called dmulife before 2026-12-05; the apps live in `dmuko/dmulife`.

A static [Astro](https://astro.build) site, published on GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. The custom domain is in `public/CNAME`.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # into dist/
```

## Pages

| Path | What |
|---|---|
| `/` | Home: the tagline, features, and the beta waitlist |
| `/privacy` | Privacy policy (Google verification and the App Store link here) |
| `/terms` | Terms of use |
| `/support` | FAQ and contact (the App Store's support URL) |

Shared settings (contact email, the Tahti Cloud MCP address, the waitlist form) are in `src/site.ts`. Until `waitlist.action` names a mailing list provider's form endpoint, the waitlist button opens an email instead.

## DNS (Gandi)

- `tahti.today`: GitHub Pages' A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` and AAAA records `2606:50c0:8000::153` … `2606:50c0:8003::153`; `www` as a CNAME to `dmuko.github.io`.
- `tahti.day`: a web redirect to `https://tahti.today` (Gandi's web forwarding).

Tracked in Linear KLU-287.
