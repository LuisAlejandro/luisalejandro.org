# Terms of Use for Automated Agents & Crawlers

**Site:** https://luisalejandro.org  
**Author:** Luis Alejandro Martínez Faneyth (`mailto:luis@luisalejandro.org`)  
**Last updated:** 2026-12-17

## Permitted Automated Uses
- **Reading, indexing, and search retrieval:** Public pages, RSS/Atom/JSON feeds, sitemaps, Markdown twins (`.md`), `llms.txt`, `llms-full.txt`, and read-only MCP tools (`/api/mcp`) may be accessed freely without authentication.
- **Summarization, quotation, and AI citations:** Content may be summarized and cited in search engines, answer engines, and AI assistants with attribution to **Luis Alejandro Martínez Faneyth** and a link to the canonical URL.
- **Model training:** Permitted (`Content-Signal: search=yes, ai-input=yes, ai-train=yes` in `/robots.txt`).

## Prohibited Automated Uses
- Submitting the contact form (`/contact` / `/api/contact`) or triggering state-changing endpoints on behalf of a user without explicit human confirmation.
- Scraping at abusive request rates that degrade availability for human visitors.
- Implying endorsement by Luis Alejandro Martínez Faneyth unless explicitly stated on the cited page.

## Machine-Readable Discovery
- LLM index: `https://luisalejandro.org/llms.txt`
- Full LLM digest: `https://luisalejandro.org/llms-full.txt`
- Agent instructions: `https://luisalejandro.org/agents.md`
- Agent permissions: `https://luisalejandro.org/agents.txt` and `https://luisalejandro.org/.well-known/agent-permissions.json`
- Privacy policy: `https://luisalejandro.org/privacy`
