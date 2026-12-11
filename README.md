# LockIn

LockIn is a local-first study challenge desk display. It uses React and Vite, IndexedDB for persistent task data, Tesseract.js for image OCR, and a small service worker for offline asset caching.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.

## Production build

Run `npm run build`. The deployable files are written to `dist/`. Use `npm run preview` to serve that build locally.

## GitHub Pages

The Vite base is relative (`./`), which supports a GitHub Pages project site under a repository path. Push this project to GitHub, enable Pages with GitHub Actions or publish the contents of `dist/` using your preferred Pages workflow. For command line publishing, install dependencies, configure `gh` authentication, then run `npm run deploy`; set the repository's Pages source to the `gh-pages` branch. The deployment must use HTTPS for PWA installation and service workers.

## Install on Android

Deploy the production build over HTTPS, open its URL in Chrome on Android, then use Chrome's menu and choose **Install app** or **Add to Home screen**. The service worker caches the application shell and same-origin assets after the first successful visit. OCR code and language data are downloaded by Tesseract.js on first use; OCR therefore needs a network connection the first time, and offline OCR availability depends on those resources having been cached by the browser. The task data itself remains in local IndexedDB.

## Data and OCR

Challenge configuration and task records are saved in IndexedDB after edits. The Data Backup settings tab exports/imports JSON. Image upload runs OCR in the browser and presents an editable review list; no tasks are added until **Assign these tasks** is pressed. The text parser recognizes day labels and makes a best-effort category guess, so verify the preview before assigning.
