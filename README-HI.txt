3D Studio AI - one-time starter package

IMPORTANT:
- This package replaces the current Code.gs and index.html. It is a functional starter, not a finished all-feature AI platform.
- Real image generation is wired to Cloudflare Workers AI. Video, 3D, voice cloning, lip-sync, payments, Firestore projects and secure plan enforcement are NOT implemented.
- Before deploying, add these Script Properties:
  CLOUDFLARE_ACCOUNT_ID = your Cloudflare account ID
  CLOUDFLARE_API_TOKEN = your Cloudflare API token
  FIREBASE_WEB_API_KEY = the Firebase web API key from your Firebase config
- In index.html, replace PASTE_APPS_SCRIPT_WEB_APP_URL_HERE with the deployed Apps Script Web App URL.
- Deploy Apps Script as Web app, Execute as Me, access Anyone. The POST endpoint verifies Firebase ID tokens before image generation.
- Apps Script ContentService may redirect POST requests; if browser CORS prevents the call, use a Cloudflare Worker proxy instead. Do not expose the Cloudflare API token in index.html.
- Free quota is provider-limited and not unlimited.
- Keep Firestore rules closed until authenticated per-user rules are implemented.
