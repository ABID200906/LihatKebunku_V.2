import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCLMe-B0pw964It2fxuR6_mPLdHuBJ9rEQ",
  authDomain: "lihatkebunku-33c78.firebaseapp.com",
  databaseURL: "https://lihatkebunku-33c78-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "lihatkebunku-33c78",
  storageBucket: "lihatkebunku-33c78.firebasestorage.app",
  messagingSenderId: "524367908891",
  appId: "1:524367908891:web:c672cdbd5e373a44b268be",
  measurementId: "G-5S8ZF1D75D"
};

const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const rtdb = getDatabase(app);
export const db = getFirestore(app);
export const auth = getAuth(app);
export default app;
