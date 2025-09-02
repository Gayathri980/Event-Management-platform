
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore"; 
import { GoogleAuthProvider , signInWithPopup } from "firebase/auth";
// import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDFRk_i9vY-nzQsgkfaq2BVxiuVmMbOIxc",
  authDomain: "workcoholproject-main.firebaseapp.com",
  projectId: "workcoholproject-main",
  storageBucket: "workcoholproject-main.firebasestorage.app",
  messagingSenderId: "376185594465",
  appId: "1:376185594465:web:0fd0e0ee9115824875c020",
  measurementId: "G-4RVRVMJ6FB"
};

console.log(firebaseConfig);
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);         
export const db = getFirestore(app);      
const provider = new GoogleAuthProvider();

export const signInWithGoogle = () => signInWithPopup(auth, provider);






