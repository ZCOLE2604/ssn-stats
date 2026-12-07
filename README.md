# SSN Stat Tracker: website version

The full step-by-step guide is the **SSN Stat Tracker: Free Website Setup Guide** doc Claude made for you. This is the short version.

No software needed: everything is done on the Firebase and GitHub websites.

1. **Firebase** (console.firebase.google.com): create a project → Firestore Database (production mode) → Rules: paste `firestore.rules` with your email → Authentication: enable Google → Project settings → add a Web app and copy the `const firebaseConfig = { … };` block.
2. **GitHub**: new **public** repository `ssn-stats` → upload every file in this folder (including `.nojekyll`).
3. On GitHub, open **config.js** → pencil icon → paste your Firebase block over the blank one (Spot 1) and put your email in Spot 2 → Commit.
4. GitHub repo **Settings → Pages** → Deploy from a branch → **main** / **(root)** → Save.
5. Firebase **Authentication → Settings → Authorized domains** → add `yourname.github.io`.
6. Open your site → **Staff sign-in** → add stat keepers in **Settings**.

To update the app later, upload only the new `index.html`. Keep your `config.js`.
