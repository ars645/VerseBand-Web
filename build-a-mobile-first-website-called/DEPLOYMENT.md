# VerseBand Deployment and NFC Setup

VerseBand is designed so one permanent public URL can be written to every NFC bracelet. The website chooses the daily verse automatically from the visitor's current date.

## Daily Updates

- The verse data lives in `data/verses.json`.
- The app calculates the current day of the year.
- Day 1 shows entry 1, Day 2 shows entry 2, and Day 365 shows entry 365.
- The browser checks the date every minute, so the verse can change after midnight without the visitor reinstalling or logging in.
- No database, account, or manual daily update is required.

## Public Access

To make the bracelet work on any phone, the site needs to be deployed to a public HTTPS URL. Vercel is the easiest option for this Next.js app.

1. Create a GitHub repository for this folder.
2. Push the VerseBand project to GitHub.
3. Go to Vercel and choose `Add New Project`.
4. Import the GitHub repository.
5. Keep the default Next.js settings.
6. Deploy.
7. Copy the final Vercel URL, for example `https://verseband.vercel.app`.

## NFC Bracelet Setup

Write the deployed URL to the NFC bracelet:

```text
https://your-verseband-domain.com
```

Use either:

- The Vercel URL, such as `https://verseband.vercel.app`
- A custom domain, such as `https://verseband.com`

Once the bracelet stores that URL, any NFC-enabled phone can tap it and open the daily verse page.

## Recommended Production Checklist

- Use a short custom domain so the NFC tag is easy to manage.
- Keep the same URL forever; update the website code instead of rewriting every bracelet.
- Test the NFC tag on iPhone and Android.
- Test once before and after midnight to confirm the daily verse changes.
- Keep `data/verses.json` at 365 entries unless you intentionally change the rotation.
