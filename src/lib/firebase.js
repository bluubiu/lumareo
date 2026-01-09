// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyBmAhK53tzu9XJzDP9lzv0DorI2sxuKWmU",
    authDomain: "website-product-304ce.firebaseapp.com",
    projectId: "website-product-304ce",
    storageBucket: "website-product-304ce.firebasestorage.app",
    messagingSenderId: "1048333229676",
    appId: "1:1048333229676:web:56bfbced536a40d2998249",
    measurementId: "G-XRNE2KSMRC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);