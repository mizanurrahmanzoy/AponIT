// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyDCbfbA7YuvZ5DKoXhccH-FUMm9qS-E1u8",
  authDomain: "apon-it.firebaseapp.com",
  projectId: "apon-it",
  storageBucket: "apon-it.firebasestorage.app",
  messagingSenderId: "788211571496",
  appId: "1:788211571496:web:7f75f5f7c307f9b3a34e1d",
  measurementId: "G-62Y6879HL2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);