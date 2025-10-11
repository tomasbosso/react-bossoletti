import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAweVkKTVbEF-pmGgoycDmAvZY4KT1ox3A",
  authDomain: "react-js-88065.firebaseapp.com",
  projectId: "react-js-88065",
  storageBucket: "react-js-88065.firebasestorage.app",
  messagingSenderId: "405503400897",
  appId: "1:405503400897:web:38086e45a6e91bb4c76d40",
  measurementId: "G-LS3WL9RSBD"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); // export DB para usar en otros módulos

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
