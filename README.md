# Quick Quote

Live site: https://peterkuo.github.io/quick-quote/

Public directory: https://peterkuo.github.io/webApps/

A fast, minimalist, offline-first quote and invoice pad for freelancers, small shops, and field technicians on phones, tablets, and desktops.

## Highlights

- **30-second slip creation**: Tap saved items, adjust quantities, and tear off a clean, watermark-free quote or invoice.
- **Direct sharing & PDF printing**: Export crisp 2x PNG cards (using Web Share API to send straight to LINE/chat apps, or PNG download fallback) and print cleanly to A4 PDF.
- **Quote to Invoice in one tap**: Save slips to local history and convert any sent quote into an invoice without retyping items.
- **Optional 5% tax**: Off by default to keep the main pad clean; enable excluded or included 5% tax in `?` Preferences when needed.
- **Private & zero-cost**: No accounts, no subscriptions, no servers. All contact info, bank details, saved items, and history stay in your browser's `localStorage`, with JSON backup export/import.

## Add to Home Screen & Offline Use

- **iPhone / iPad (Safari)**: Open the live site, tap **Share → Add to Home Screen → Add**. Adding multiple copies from Safari gives each icon its own isolated local storage.
- **Android (Chrome)**: Open the **⋮** menu and choose **Install** or **Add to Home screen**.
- **Update behavior**: Browser tabs and launches from the public directory check for updates automatically when online; standalone Home Screen icons update only when you tap **Check for updates and install** inside `?`; downloaded single-file HTML copies (`Ctrl+S` / `⌘S`) stay fixed offline.

## Languages & Privacy

- Built-in language switcher supporting 18 languages (defaults to your browser's primary language, falling back to English).
- Online page views on the official GitHub Pages URL are counted anonymously via GoatCounter without sending URL parameters, personal data, or offline usage.

## Local Development & Verification

```sh
node tools/icons.mjs
node tools/offline.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## License

MIT © 2026 TaiOne
