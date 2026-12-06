# NEXUS TOOLBOX

Your all-in-one digital workspace.

NEXUS TOOLBOX is a modular, Persian-first, local-first toolbox for everyday digital tasks. The initial foundation is built with Vite and vanilla JavaScript.

## Current release: 0.1.0

### Available
- Responsive Persian RTL workspace and navigation
- Quick Save for links and notes, with local persistence and search
- Text Lab: word/character/line counts, whitespace cleanup, empty-line removal, case conversion
- Media Lab: resize and export PNG, JPG, and WEBP images locally in the browser
- Dev Lab: JSON formatter/validator, UUID generator, UTF-8 Base64, HEX/RGB color helper
- Basic PWA manifest and service worker foundation
- Local data stays in the browser; no account or backend required

### Planned
- Cloud sync and accounts
- Network diagnostics / real speed testing
- Encrypted vault
- Cross-device storage
- Advanced file conversion and batch processing

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Data and privacy
Quick Save data is stored in the current browser's localStorage. Clearing browser site data may remove it. This version does not send saved data to a NEXUS server. Do not store passwords, recovery codes, or highly sensitive information in this early release.

## Project structure

```text
NEXUS-TOOLBOX/
├── index.html
├── manifest.json
├── service-worker.js
├── assets/
│   └── nexus-mark.svg
├── src/
│   ├── main.js
│   ├── storage.js
│   └── styles.css
└── docs/
```

## Roadmap
See [docs/roadmap.md](docs/roadmap.md) and [docs/architecture.md](docs/architecture.md).

## License
No license has been selected yet. All rights are reserved by the repository owner unless a license is added.