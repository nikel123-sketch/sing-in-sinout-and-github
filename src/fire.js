// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJHR8Oe2IPye8FRnFqhSf1t72X695wcXc",
  authDomain: "sing-in-sing-out-442f7.firebaseapp.com",
  projectId: "sing-in-sing-out-442f7",
  storageBucket: "sing-in-sing-out-442f7.firebasestorage.app",
  messagingSenderId: "662418906618",
  appId: "1:662418906618:web:9b678a51171c02555d5843",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);