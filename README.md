# NEXUS TOOLBOX

A bilingual (Persian / English), local-first digital workspace built with Vite and vanilla JavaScript.

## Current foundation

- Responsive workspace with Persian RTL and English LTR interface switching.
- Quick Save for links and notes with local browser persistence, search and delete.
- JSON backup export and restore for Quick Save data.
- Text Lab with word / character / line counts, cleanup, case conversion, font preview, Unicode text styles and an emoji picker.
- Media Lab for local image resize and PNG / JPG / WEBP export.
- Dev Lab: JSON formatting and minification, UUID, UTF-8 Base64, HEX / RGB.
- Network Lab: user-triggered approximate download test using Cloudflare's public test endpoint; no upload test.
- Private Vault prototype: AES-GCM encrypted local notes using a passphrase.
- PWA manifest and service worker cache for the Pages app shell.

## Important limitations

- Cloud sync and cross-device accounts are not implemented; they require a backend, authentication, and a defined sync / conflict strategy.
- The Private Vault is an experimental local-notes feature, not a reviewed password manager. Do not use it as the only storage for critical passwords or recovery codes. Losing the passphrase means losing access to its encrypted contents.
- Quick Save backups do not include the encrypted vault. Keep backups somewhere safe.
- Network measurements are approximate and may be blocked by browser, network, or endpoint restrictions. The test downloads about 5 MB only when started by the user.
- Media Hub integrations and App Lab utilities are not yet implemented. Downloads from third-party platforms must use official, permitted methods.
- Font selection changes the editor preview. Unicode styles affect Latin characters; Persian letters may not have equivalent Unicode variants.
- Browser data can be removed by clearing site data. Export backups regularly.

## Development

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
npm run build
npm run preview
```

## GitHub Pages

Deploy from branch: `main`, folder: `/docs`.

## Privacy

The core workspace stores user content locally in the browser. The optional Network Lab test contacts Cloudflare only after the user starts it. No NEXUS cloud service is configured.

## License

No license has been selected. All rights are reserved by the repository owner unless a license is added.
