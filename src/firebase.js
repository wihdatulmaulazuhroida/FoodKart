import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyCIXTTi3TR1Fb6hH5C7p_zHMK6zuT0GV98",
    authDomain: "foodkart2-19aef.firebaseapp.com",
    projectId: "foodkart2-19aef",
    storageBucket: "foodkart2-19aef.firebasestorage.app",
    messagingSenderId: "524650886968",
    appId: "1:524650886968:web:5d95527bb79deae449b3cd",
    measurementId: "G-KZS1PWNMNX"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export default app;
