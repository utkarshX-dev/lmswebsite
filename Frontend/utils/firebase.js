// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "vincentra-32c3c.firebaseapp.com",
  projectId: "vincentra-32c3c",
  storageBucket: "vincentra-32c3c.firebasestorage.app",
  messagingSenderId: "339110167244",
  appId: "1:339110167244:web:fa569e064fadb1de623869",
  measurementId: "G-SZDSTVW253"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {auth, provider};