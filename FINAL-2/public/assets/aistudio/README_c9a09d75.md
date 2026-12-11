<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/91ac4cfa-0e39-4dfa-9bf3-190bd5a8e1a6

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


## Creative redesign update

This version adds an editorial dark / acid-lime visual layer in `src/creative-theme.css`. It is intentionally separated from the existing page components so the current routes, project content, contact form, WhatsApp widget, and `/api/contact` integration remain in place.

The supplied project does not currently include an admin route or admin API. The existing `server.ts` exposes `/api/health` and `/api/contact` only. A real admin dashboard with secure login and persistent editing requires an agreed authentication and data-storage backend; do not treat a visual-only dashboard as production admin functionality.
