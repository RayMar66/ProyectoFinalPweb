// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB8h0QssQKpjb3xGIZKbAHrQu9s0FTeQ9Q",
  authDomain: "muro-interactivo-667f2.firebaseapp.com",
  projectId: "muro-interactivo-667f2",
  storageBucket: "muro-interactivo-667f2.firebasestorage.app",
  messagingSenderId: "261492034642",
  appId: "1:261492034642:web:0e6d68968c913f0b2b638b",
  measurementId: "G-G1RNPN5H03"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);

// Export the app instance
export default app;