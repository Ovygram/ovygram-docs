# Ovygram Plugin SDK Documentation

Official documentation portal for **Ovygram Desktop Plugin SDK 6**, built with
[Astro Starlight](https://starlight.astro.build/) and published on GitHub Pages.

- **Docs (EN):** https://ovygram.github.io/ovygram-docs/
- **Docs (RU):** https://ovygram.github.io/ovygram-docs/ru/
- **AI / LLM Index:** https://ovygram.github.io/ovygram-docs/llms.txt
- **Full AI Context (single Markdown file):** https://ovygram.github.io/ovygram-docs/llms-full.txt
- **Main Client & SDK Repository:** https://github.com/Ovygram/Ovygram

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

During `npm run build`, `starlight-llms-txt` automatically generates `llms.txt`,
`llms-full.txt`, `llms-small.txt`, and topic-specific Markdown bundles alongside
the static HTML site and Pagefind search index.
