3D STUDIO AI — BACKEND SETUP (Hindi)
=====================================

Is package mein Cloudflare Worker backend + D1 database ka starter hai.
Ye login token verify karta hai, Cloudflare AI se IMAGE generate karta hai,
daily image quota server par enforce karta hai, aur projects save/list karta hai.

IMPORTANT: Video generation, 3D character generation, voice cloning aur Hindi
lip-sync abhi real provider ke bina enabled nahi hain. API unke liye clear
PROVIDER_NOT_CONFIGURED response degi. Payment gateway bhi connected nahi hai.
Basic/Premium plan abhi admin ke through manually assign honge.

A. Cloudflare dashboard se setup (mobile par Chrome > Desktop site)
1. Workers & Pages > Create > Worker. Worker ka naam 3d-studio-ai-api.
2. Worker editor mein src/index.js ka poora code paste karke Deploy karein.
   (Ya Wrangler se deploy kar sakte hain.)
3. Storage & Databases > D1 > Create database. Naam: 3d-studio-ai-db.
4. D1 database > Console mein migrations/0001_init.sql ka poora SQL run karein.
5. Worker > Settings > Bindings > Add > D1 database:
   Variable name: DB
   Database: 3d-studio-ai-db
6. Worker > Settings > Bindings > Add > Workers AI:
   Variable name: AI
7. Worker > Settings > Variables and Secrets > Add secret:
   Name: ADMIN_SECRET
   Value: apna lamba random password (chat mein share NA karein).
8. src/index.js ke top par FIREBASE_WEB_API_KEY mein apna Firebase Web API key
   daalein. Ye public web key hai; Cloudflare secret ki tarah treat na karein.
9. Deploy karein. Worker URL note karein:
   https://3d-studio-ai-api.<your-subdomain>.workers.dev

B. Test
Browser mein Worker URL open karein. JSON mein ok:true aur status:ready aana chahiye.

Image API:
POST https://YOUR-WORKER-URL/image
Header: Authorization: Bearer FIREBASE_ID_TOKEN
Header: Content-Type: application/json
Body: {"prompt":"A cinematic documentary thumbnail about ancient India"}

Projects save:
POST /projects
Body: {"title":"My image","kind":"image","prompt":"..."}
Projects list:
POST /projects/list
Body: {}

C. Existing GitHub Pages frontend
Frontend ke JavaScript mein backend URL ko Worker URL set karna hoga.
Image request mein Firebase current user ka ID token Authorization header mein bhejna hoga.
Example:
const token = await firebase.auth().currentUser.getIdToken();
fetch(WORKER_URL + "/image", {
  method:"POST",
  headers:{"Content-Type":"application/json","Authorization":"Bearer "+token},
  body:JSON.stringify({prompt})
});

D. Plans / limits (server-side defaults)
Free: 5 images/day, 1 video/day policy placeholder, max video 15 sec, 360p/480p.
Basic: 50 images/day, max video 10 min, 720p/1080p.
Premium: 200 images/day, max video 20 min, up to 4K.
Image limits are starter defaults and can be changed in POLICIES in src/index.js.
Video limits are policy metadata only until a real video provider is connected.
Paid plans are NOT automatically activated by payment in this package.

E. Admin plan assignment
POST /admin/plan
Header: X-Admin-Secret: YOUR_ADMIN_SECRET
Header: Content-Type: application/json
Body: {"uid":"FIREBASE_USER_UID","plan":"basic"}
Allowed plans: free, basic, premium.
Never put ADMIN_SECRET in GitHub/frontend or share it in chat.

F. Cost / safety
Workers AI availability and free daily allowance depend on Cloudflare account/model
and may change. Check Cloudflare dashboard usage. Do not enable paid billing if
you want zero spend. Never publish ADMIN_SECRET or API tokens.
