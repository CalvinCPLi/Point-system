# Love Points 💖
A cute, phone-friendly point tracker. Your girlfriend awards or deducts points with a reason; the total and history are shared live.

## 1. Turn on GitHub Pages
Repo → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Your site: `https://<you>.github.io/<repo>/`.

## 2. Shared storage (free Firebase, ~5 min)
1. https://console.firebase.google.com → Add project (skip Analytics).
2. Build → Firestore Database → Create database (production mode, any region).
3. Firestore → Rules → paste `firestore.rules` → Publish.
4. Project settings (gear) → Your apps → Web (`</>`) → register → copy the `firebaseConfig` object.
5. Paste it into `config.js` (replace `null`), commit.

## 3. Notifications (free, optional)
Install the ntfy app on both phones. Pick two long random topic names, put them in `config.js` as `NTFY_HIM` and `NTFY_HER`, and each person subscribes to their own topic in the app (anyone who knows a topic name can read it, so keep them random).

## 4. Bubu's login (real auth)
1. Firebase console → Build → Authentication → Get started → Sign-in method → enable **Email/Password**.
2. Authentication → Users → Add user: Bubu's email and a password (share it with her).
3. In `firestore.rules`, replace `BUBU_EMAIL_HERE` with that exact email and publish the rules again.

Only that account can award, deduct, undo, or edit rewards/buttons. Anyone (Dudu) can view, redeem a reward and add notes/appeals. In demo mode (no Firebase) the unlock button just opens the controls.
