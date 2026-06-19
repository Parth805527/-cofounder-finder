import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyConzT6W-YzfKerRLC-iCXuaMrCwO2nHwc",
  authDomain: "cofounder-finder-27a87.firebaseapp.com",
  projectId: "cofounder-finder-27a87",
  storageBucket: "cofounder-finder-27a87.firebasestorage.app",
  messagingSenderId: "1056176289616",
  appId: "1:1056176289616:web:01b7c305f38e9ab2cf5e55"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };