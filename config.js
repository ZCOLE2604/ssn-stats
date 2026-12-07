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
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

/* ---- SPOT 2 ------------------------------------------------------
   Put your admin Google email between the quotes (all lowercase).
   ------------------------------------------------------------------ */
const adminEmail = "you@example.com";

/* ---- Don't change anything below this line ---- */
window.SSN_CONFIG = { firebase: firebaseConfig, admins: [adminEmail] };
