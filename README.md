# Strongbox Website

Bilingual website for SB Hybrid Performance in Mallorca. GitHub is the shared source for website development. Follow the [shared agent guide](https://github.com/dmilesrossello/Strongbox-Agents/blob/main/AGENTS.md) for branch ownership, reviews, and handoffs.

## Local development

```sh
npm install
npm run dev
```

Run `npm run check` and `npm run build` before opening a pull request. With the GitHub Pages base path, the local homepages are at `/Strongbox-Website/es/` and `/Strongbox-Website/en/`.

## Publishing

The live site is at https://dmilesrossello.github.io/Strongbox-Website/ (Spanish at `/es/`, English at `/en/`).

`.github/workflows/deploy-pages.yml` runs `npm test` and `npm run build`, then deploys `dist/` to GitHub Pages on every push to `main`. It can also be started from the Actions tab ("Deploy to GitHub Pages" → Run workflow). One-time setup: in Settings → Pages, set Source to "GitHub Actions".

To roll back, revert the bad commit on `main` (or re-run the workflow from an earlier successful run). The page uses the supplied SB logo and DM Sans files, current public membership/contact information, and a lazy-loaded Instagram profile embed.
