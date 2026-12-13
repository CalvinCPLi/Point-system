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

## 4. PIN
Set `PIN` in `config.js` so only she gets the controls (it's a light lock, fine for a fun app; anyone technical could bypass it). Keep the site link private-ish.

Until Firebase is configured the app runs in demo mode (data only on that device).
