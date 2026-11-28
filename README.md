# Digital Letter

Digital Letter is a small web experience for making and sending a personal digital keepsake.

Live site: [digiletter.web.app](https://digiletter.web.app)

Instead of opening as a plain message, a recipient first sees a wax-sealed envelope. Breaking the seal reveals a scrapbook-style letter with photos, a handwritten-style note, decorations, an optional Spotify song, and an interactive question. It is designed for moments such as birthdays, anniversaries, weddings, graduations, thank-you notes, apologies, encouragement, and love letters.

## How it works

1. Open the envelope by tapping the wax seal.
2. Open **Customize & Share** to edit the recipient, greeting, message, sign-off, photos, colors, typography, and occasion.
3. Preview the letter in **Recipient View** and choose whether to include the Yes/No interaction, playful No button, hearts, and a Spotify track.
4. Copy a shareable link for the recipient, or download a self-contained `digital-letter-keepsake.html` file.

The recipient opens the shared link directly into the sealed-envelope experience. The project is a front-end-only site: it does not require a database, account, or server-side application. Letter settings are encoded into the generated link or exported into the downloaded HTML keepsake.

## Run locally

Serve this folder from a local web server because sharing and the standalone export use browser features that require HTTP/HTTPS:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Firebase Hosting

This is a static HTML/CSS/JavaScript site hosted on Firebase Hosting. The Firebase project is `digiletter-d83a4`, and the deployed Hosting site is `digiletter`.

To publish an update from this folder:

```powershell
npm install -g firebase-tools
firebase login
firebase use digiletter-d83a4
firebase deploy --only hosting:digiletter
```

No build command is needed. The deployment serves the contents of this folder directly at [digiletter.web.app](https://digiletter.web.app).
