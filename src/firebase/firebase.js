// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCi2xdBpDFXwQTFbt5npV5fW1rZkKOnDBo",
  authDomain: "future-book-1a9e8.firebaseapp.com",
  projectId: "future-book-1a9e8",
  storageBucket: "future-book-1a9e8.firebasestorage.app",
  messagingSenderId: "1056477737178",
  appId: "1:1056477737178:web:7b67f35b3c25e39e10f5e3",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;
