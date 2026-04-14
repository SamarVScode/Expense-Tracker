import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAmESyiwpa7LVBIWjj0cgKf15wvXfXBXbY",
  authDomain: "expense-tracker-aa651.firebaseapp.com",
  projectId: "expense-tracker-aa651",
  storageBucket: "expense-tracker-aa651.firebasestorage.app",
  messagingSenderId: "561317548035",
  appId: "1:561317548035:web:85672057c3a9e8f3c0fe36",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
