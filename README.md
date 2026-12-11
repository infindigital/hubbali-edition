# ವಾರ್ತಾಭಾರತಿ — ಉತ್ತರ ಕರ್ನಾಟಕ ಆವೃತ್ತಿ ಲೋಕಾರ್ಪಣೆ

Invitation website for the launch of Vartha Bharati's Uttara Karnataka edition
(Saturday, 19 December 2026, 10:30 AM — Sawai Gandharva Kala Mandir, Deshpande Nagar, Hubballi).

Plain static site, no build step. Open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
```

Deploy by pointing any static host (Vercel, Netlify, GitHub Pages, cPanel) at the repository root.

## Structure

- `index.html` — all invitation content (Kannada)
- `english.html` — the same page in English, from the English invitation card
- `assets/css/style.css` — styles; fonts are self-hosted in `assets/fonts`
- `assets/js/main.js` — countdown, share button, scroll reveal
- `assets/event.ics` — "add to calendar" file
- `assets/img` — masthead and network logos (vector, taken from the print invitation), ornaments, card pages

## Before going live

- `og:image` in `index.html` is a relative path. WhatsApp/Facebook previews need an absolute URL,
  so change it to `https://<your-domain>/assets/img/og-invitation.jpg` once the domain is known.
- The calendar entry assumes the programme ends at 1:30 PM; the invitation gives only the start time.
