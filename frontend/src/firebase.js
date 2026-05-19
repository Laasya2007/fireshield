// src/firebase.js
import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD57fnSBbmKY8Xblppp8PWTGy7C-WKPZQQ",
  authDomain: "fireshield-innov.firebaseapp.com",
  databaseURL: "https://fireshield-innov-default-rtdb.firebaseio.com",
  projectId: "fireshield-innov",
  storageBucket: "fireshield-innov.firebasestorage.app",
  messagingSenderId: "856627407316",
  appId: "1:856627407316:web:95d8dffcf13c49301d4e41",
  measurementId: "G-VD9TLENM7N"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
