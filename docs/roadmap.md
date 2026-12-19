# NEXUS TOOLBOX Roadmap

A feature is complete only after implementation and basic validation.

## Foundation — implemented
- [x] Responsive application shell and navigation.
- [x] Quick Save for links and notes with local persistence, search and delete.
- [x] Text Lab cleanup, counts, case conversion, font preview, Unicode styles and emoji picker.
- [x] Media Lab image resize and PNG / JPG / WEBP export.
- [x] Dev Lab JSON, Base64, UUID and HEX / RGB utilities.
- [x] Persian RTL and English LTR interface switch.
- [x] Local Quick Save backup export and restore.
- [x] PWA manifest and service worker app-shell cache.
- [x] Network Lab approximate, user-triggered download test.
- [x] Experimental encrypted local notes vault.

## Next — planned
- [ ] Quick Save folders, tags, favorites, and richer filtering.
- [ ] Media Lab crop, rotate, compression controls, SVG handling, and batch processing.
- [ ] App Lab: QR generation, file metadata, and safe file utilities.
- [ ] Media Hub with permitted previews and watch-list organization.
- [ ] Network Lab upload test, history, and more reliable diagnostics.
- [ ] Accessibility, localization completeness, and desktop/mobile interaction testing.

## Cloud and security — requires separate design
- [ ] Optional cloud sync and accounts.
- [ ] Cross-device storage and conflict resolution.
- [ ] Review Private Vault threat model and key management before treating it as suitable for sensitive data.
- [ ] Backup / restore strategy for encrypted vault data.

## Release checklist
- [ ] Production build succeeds.
- [ ] Main flows tested on desktop and mobile browsers.
- [ ] Offline install behavior verified on supported browsers.
- [ ] No placeholder control presented as a working feature.
- [ ] Known limitations documented.
