/* ==================================================================
   SSN STAT TRACKER SETTINGS
   You only change the two marked spots below. Edit this file right
   on GitHub (pencil icon); you don't need any software.
   ================================================================== */

/* ---- SPOT 1 ------------------------------------------------------
   Delete the 8 lines from "const firebaseConfig" down to "};" below,
   and paste the block Firebase gives you in their place.
   It starts with   const firebaseConfig = {   and ends with   };
   Do NOT paste any lines that start with "import" or "//".
   ------------------------------------------------------------------ */
const firebaseConfig = {
  apiKey: "AIzaSyDvwix5Pmss0w4771n2K-6T8k7Z30moeHI",
  authDomain: "ssnstats.firebaseapp.com",
  projectId: "ssnstats",
  storageBucket: "ssnstats.firebasestorage.app",
  messagingSenderId: "942734515724",
  appId: "1:942734515724:web:8a22c9dafa9805e3295829"
};

/* ---- SPOT 2 ------------------------------------------------------
   Put your admin Google email between the quotes (all lowercase).
   ------------------------------------------------------------------ */
const adminEmail = "zcole@shallowaterisd.net";

/* ---- Don't change anything below this line ---- */
window.SSN_CONFIG = { firebase: firebaseConfig, admins: [adminEmail] };
