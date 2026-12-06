# Architecture Notes

## Goals

NEXUS TOOLBOX should be modular, responsive, privacy-conscious, and useful without a server for its core features.

## Initial application structure

The first implementation can use plain HTML, CSS, and JavaScript ES modules, bundled by Vite. Avoid introducing a framework or large dependency unless a concrete requirement justifies it.

Suggested structure as the application grows:

```text
src/
  core/
    app.js
    router.js
    storage.js
    settings.js
  modules/
    quick-save/
    text-lab/
    media-lab/
    dev-lab/
  shared/
    components/
    utils/
  styles/
    main.css
    layout.css
    components.css
    themes.css
```

Do not create every folder in advance. Add a module when its first working feature is implemented.

## Data and storage

- Use IndexedDB for structured local records and larger user-managed data.
- Use localStorage only for small preferences where appropriate.
- Keep storage access behind a small core API rather than accessing browser storage throughout the UI.
- Provide export/backup and clear deletion behavior before expanding data storage.
- Explain that browser storage can be cleared by the user or browser and is not a substitute for a backup.

## PWA and offline behavior

PWA support is a later milestone. Add a manifest and service worker only after the app shell and asset paths are stable. Cache static application assets deliberately; do not cache private user data or API responses indiscriminately.

## Security and privacy

- Never commit API keys, access tokens, passwords, or private user files.
- Do not implement custom password storage casually.
- Private Vault requires a separate threat model, careful key handling, and review before it is used for sensitive information.
- Use the Web Crypto API for cryptographic operations if a reviewed design calls for it; encryption does not remove the need for safe key management and backups.
- Prefer official APIs and permitted integration methods.

## Future cloud sync

Cloud sync is optional and out of scope for the first prototype. Before implementation, define authentication, data ownership, transport security, server-side authorization, backups, deletion, and conflict resolution.

## Browser limitations

Browser applications cannot freely inspect the entire device, measure arbitrary network paths, or access all files without user permission. Network diagnostics, file operations, and media integrations must be designed around supported browser APIs and clearly documented limitations.
