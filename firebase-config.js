import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyAmzELCTydllNLhGJ8R0_a3r12T4wiQD_A",
    authDomain: "akaza-17072.firebaseapp.com",
    databaseURL: "https://akaza-17072-default-rtdb.firebaseio.com",
    projectId: "akaza-17072",
    storageBucket: "akaza-17072.firebasestorage.app",
    messagingSenderId: "230450736754",
    appId: "1:230450736754:web:ab3910d82728a9c9a19ceb",
    measurementId: "G-FCZBERL8V8"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);