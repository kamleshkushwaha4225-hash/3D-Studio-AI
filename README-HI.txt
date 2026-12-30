3D STUDIO AI — ALL FEATURES FRONTEND PACKAGE v5

PLAN RULES SHOWN IN THIS VERSION
FREE: one video per day; maximum 15 seconds per video; 360p or 480p.
₹100/month BASIC: maximum 10 minutes per video; 720p or 1080p.
₹499/month PREMIUM: maximum 20 minutes per video; up to 4K (only if the selected AI provider supports it).

IMPORTANT
- Duration and quality choices change according to the current plan in the frontend.
- A browser-only daily limit is not secure; users can bypass it by clearing browser data or using another device. Enforce one-video-per-day and plan limits on a backend using authenticated user IDs and server timestamps.
- Paid plan activation must happen only after payment gateway verification on the server. The current subscription buttons do not collect money or activate paid plans.
- Actual AI image/video generation, photo-to-video, 3D model generation, voice cloning and Hindi lip-sync require secure server-side AI provider integrations.
- Do not put AI provider secret keys in public GitHub code.
- Password reset currently sends Firebase's standard reset email link, not an OTP.
- 4K availability depends on the connected AI provider and may cost more; do not advertise it as available until provider integration confirms it.

UPLOAD
Replace root index.html, manifest.json and sw.js in the GitHub repository. Keep README-HI.txt if desired. Commit changes and wait for GitHub Pages deployment.
