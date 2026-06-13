# VerseBand

VerseBand is a mobile-first Next.js website for NFC-enabled bracelets. It shows a daily Bible verse, reflection, and prayer, then lets visitors read the full passage or share a generated verse card.

## Features

- Local 365-entry verse JSON data source
- Day-of-year verse selection
- Automatic daily updates with no login or database
- Random high-quality full-screen background image
- Dark readability overlay
- Bible Gateway full-passage links
- Share card generation with the VerseBand brand
- SEO metadata for Vercel deployment
- Permanent public URL support for NFC bracelets

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Build

```bash
npm run build
```

## Deploy for NFC Bracelets

Deploy this project to Vercel, then write the deployed HTTPS URL to the NFC bracelet. Every phone that taps the bracelet will open the same public URL, and VerseBand will choose the daily verse automatically.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the full setup.
