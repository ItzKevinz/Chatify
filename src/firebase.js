import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import axios from "axios";

const firebaseConfig = {
  apiKey: "AIzaSyBHMTpMlUd8_UMn3zFEbmkN-GSQ-jPX6OY",
  authDomain: "chatify-e88bc.firebaseapp.com",
  projectId: "chatify-e88bc",
  storageBucket: "chatify-e88bc.firebasestorage.app",
  messagingSenderId: "4152814897",
  appId: "1:4152814897:web:0ff599be47c69898b55410",
  measurementId: "G-Z86RK25V7J"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();