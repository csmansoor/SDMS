# SDMS — Smart Dispenser Monitoring System

Marketing website for the **Smart Dispenser Monitoring System (SDMS)** — an IoT + mobile
platform that puts every kilogram of a CNG / petrol station under the owner's control.

*har kilogram ab aap ke control mein*

## What's here

A clean, single-page marketing site built with plain HTML, CSS and vanilla JS
(no build step, no dependencies) in the **Electric Kiwi** palette.

```
SDMS/
├─ index.html        # page markup
├─ css/styles.css    # styles + design tokens
├─ js/main.js        # scroll-reveal animations + stat count-up
└─ assets/           # logo + app screenshots
```

## Sections
- Banner hero with download buttons (iOS / Android)
- How it works (IoT flow: Sense → Transmit → Process → Monitor)
- Hardware (ESP32 + sensors)
- The app (six real screens with descriptions)
- Features grid
- About Us
- Download

## Run locally
Just open `index.html` in a browser, or use a static server:

```bash
npx serve .
# or VS Code: right-click index.html → Open with Live Server
```

## Deploy
Any static host works — GitHub Pages, Vercel, Netlify.
For GitHub Pages: Settings → Pages → deploy from the `main` branch root.
