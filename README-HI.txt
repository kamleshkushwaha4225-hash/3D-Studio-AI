3D Studio AI v2 — Hindi setup

1. GitHub repository kholiye.
2. Purani index.html, manifest.json aur sw.js ko is ZIP ke naye files se replace kijiye.
3. GitHub par Commit changes dabaiye.
4. GitHub Pages par site refresh kijiye. Phone browser mein cache issue ho to site ko reload karein.

Is version mein:
- Mobile-friendly dashboard
- Text-to-video / photo-to-video form
- 9:16 / 16:9, 720p / 1080p, duration aur model choices
- Character brief, voice file selection
- Local My Projects list
- Firebase Email/Password aur Google sign-in UI

IMPORTANT:
Ye working frontend prototype hai, real AI video generation/voice cloning nahi.
Generate button abhi prompt ko phone ke browser mein save karta hai.
Real video ke liye secure server/backend aur AI video API chahiye.
API secret kabhi index.html mein mat daaliye.
Firebase Authentication provider aapne enable kiye hain. Google sign-in ke liye Firebase Console > Authentication > Settings > Authorized domains mein GitHub Pages domain add hona chahiye:
kamleshkushwaha4225-hash.github.io

Firestore abhi deny-all rules par hai, isliye ye prototype cloud database mein kuch write nahi karta.
