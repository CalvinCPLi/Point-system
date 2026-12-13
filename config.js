// Paste your Firebase web config here (see README.md). Leave null for demo mode (this device only).
export const HIM = "Dudu";   // earns the points
export const HER_EMAIL = "f.ye@hotmail.com"; // only this login sees the controls (must match firestore.rules)
export const HER = "Bubu";   // awards/deducts and sets rewards
// Push notifications via ntfy.sh (free, no account). Pick two long random topic names,
// then each person installs the ntfy app and subscribes to their own topic.
export const NTFY_HIM = "";  // Dudu gets pinged when Bubu awards/deducts/answers
export const NTFY_HER = "";  // Bubu gets pinged when Dudu appeals/comments/redeems
export const firebaseConfig = {
  apiKey: "AIzaSyCEre2Mzs09YtkjWUZAfmAALL9xFYjVqWQ",
  authDomain: "love-points-a31de.firebaseapp.com",
  projectId: "love-points-a31de",
  storageBucket: "love-points-a31de.firebasestorage.app",
  messagingSenderId: "58327183689",
  appId: "1:58327183689:web:0afffbe88ba6369df12a98",
  measurementId: "G-HTX0K5RVVD"
};
