// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// ✅ Your Firebase config (same one you copied from Firebase)
const firebaseConfig = {
  apiKey: "AIzaSyC_Nu3_mB-kdnOLXsN78suAtqFwwpK0Erk",
  authDomain: "tech2school-3832c.firebaseapp.com",
  projectId: "tech2school-3832c",
  storageBucket: "tech2school-3832c.firebasestorage.app",
  messagingSenderId: "47475720345",
  appId: "1:47475720345:web:29e30c907dab01a0653808",
  measurementId: "G-N4LRFN0V4L",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Firestore normally (simpler & more stable)
const db = getFirestore(app);

export { db };
