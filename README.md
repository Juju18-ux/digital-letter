# Digital Letter

A small, responsive digital-letter website built with plain HTML, CSS, and JavaScript.

## Files

- `index.html` — page structure and content
- `styles.css` — responsive styling and animations
- `app.js` — page interactions

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server:

```powershell
python -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploy with Firebase Hosting

1. Install the Firebase CLI: `npm install -g firebase-tools`
2. Sign in: `firebase login`
3. From this folder, run `firebase init hosting`.
4. Select your Firebase project, use `.` as the public directory, and choose **No** when asked to configure it as a single-page app.
5. Deploy with `firebase deploy --only hosting`.

The deployed URL will be shown by the Firebase CLI and will also appear in the Firebase console under **Hosting**.
