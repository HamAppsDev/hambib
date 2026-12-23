# Citation Card

A free, open-source citation generator. Paste a link, DOI, ISBN or title, check the details, and get a ready-to-paste bibliography in **Chicago (18th edition)** or **APA (7th edition)** — plus footnotes and in-text citations with one click.

It's a single HTML file. No account, no server, no AI required.

## Features

- **Paste a link → editor popup** with every field filled in and missing ones highlighted in red. Nothing is saved until you confirm.
- **Bibliography page** that's ready to paste: alphabetical, double-spaced, hanging indent (0" first line, 0.5" after), in the font and size you choose.
- **One-click copy** after each entry: in-text citation, footnote (single-spaced), or bibliography entry. Italics and formatting survive pasting into Word or Google Docs.
- **Projects**: keep a separate bibliography per paper, rename them, merge them (duplicates are dropped automatically), and hide the sidebar.
- **Duplicate check** before saving.
- **Export**: copy the bibliography (formatted or plain text), or download it as a Word document (.docx, double-spaced with hanging indents), plain text (.txt), or a project file (.json) that anyone can import.
- **Share with a group** (when run inside Claude): turn a project into a shared one with a 6-character join code. Everyone who joins works on the same reference list, and changes appear for everyone right away. Outside Claude, share a project by exporting its .json file.
- **Fonts**: Aptos, Arial, Calibri, Cambria, Georgia, Helvetica, Lucida Sans Unicode, Times New Roman; sizes 8–18 pt.
- Everything is stored in your own browser (`localStorage`). Nothing is uploaded.

## How autofill works

Each lookup tries these in order and stops as soon as it has a complete citation (15-second limit):

1. **The page's own citation data**, via the *Grab citation* bookmark (see below). Exact — this is the same metadata Google Scholar and Zotero read.
2. **Free citation databases** (no key needed):
   - [Wikipedia's Citoid](https://www.mediawiki.org/wiki/Citoid) for URLs, DOIs and ISBNs
   - [Crossref](https://www.crossref.org/documentation/retrieve-metadata/rest-api/) for journal articles (DOIs)
   - [Open Library](https://openlibrary.org/developers/api) for books (ISBNs)
3. **Optional AI** to fill gaps — only if you add a key in Settings (Google Gemini's free tier works).
4. **Manual entry** — always available.

## The "Grab citation" bookmark

Browsers don't let one website read another, so for ordinary web pages the most accurate option is a bookmark that runs on the article itself:

1. Open **Settings** (gear icon) and drag **Grab citation** to your bookmarks bar.
2. On any article, click **Grab citation**. It copies the page's citation tags.
3. Paste into Citation Card's URL box and press **Cite**.

It only reads the page you're on, only when clicked, and sends nothing anywhere. The readable source is in [`bookmarklet.js`](bookmarklet.js).

## Run it

- **Locally:** download `index.html` and open it in your browser.
- **On GitHub Pages:** fork this repo → *Settings → Pages* → deploy from the `main` branch. Your copy will be live at `https://<your-username>.github.io/<repo-name>/`.

## Optional AI key

AI is **not required** — the bookmark and free databases handle most sources, and manual entry always works. AI only fills gaps when a lookup comes back incomplete.

In **Settings → AI autofill**, pick a provider and paste a key:

| Provider | Cost | Get a key |
|---|---|---|
| Google Gemini (default) | Free tier, no credit card | [aistudio.google.com/apikey](https://aistudio.google.com/apikey) |
| OpenRouter | Free models (names ending in `:free`), no credit card | [openrouter.ai/keys](https://openrouter.ai/keys) |
| Anthropic Claude | Paid | [console.anthropic.com](https://console.anthropic.com/) |

Keys are stored only in your browser and sent only to the provider you pick. Free tiers have daily limits, and providers may use free-tier requests to improve their models — a lookup only sends the link and citation fields. Never commit a key to this repo or share a hosted copy with your key in it.

When the page runs as an artifact inside Claude, it uses Claude automatically (and, in the Claude desktop app, an optional local [Fetch MCP server](https://github.com/modelcontextprotocol/servers/tree/main/src/fetch) named `fetch` to read pages directly).

## Citation styles

- **Chicago 18th edition, notes and bibliography**: full notes, shortened notes, bibliography. In-text citations use Chicago's author-date form.
- **APA 7th edition**: reference list and in-text citations (APA doesn't use citation footnotes).
- Source types: web pages, news and magazine articles, journal articles, reports, books.

Formatting follows each manual's rules, but always check against your instructor's or publisher's requirements. This project isn't affiliated with the University of Chicago Press or the American Psychological Association, and it doesn't reproduce text from either manual.

## Contributing

Issues and pull requests are welcome — especially new source types, more styles (MLA, Harvard), and fixes for edge cases in name or title formatting.

## License

[MIT](LICENSE). Citation data comes from Wikimedia, Crossref and Open Library under their respective terms.
