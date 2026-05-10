import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
    apiKey: "AIzaSyDSTHx3ufacAAxxqY9r7ADD3odwmfiKjBU",
    authDomain: "proiect-cloud-a2cce.firebaseapp.com",
    projectId: "proiect-cloud-a2cce",
    storageBucket: "proiect-cloud-a2cce.firebasestorage.app",
    messagingSenderId: "629193211739",
    appId: "1:629193211739:web:067f8210cf20f0d28b247e",
    measurementId: "G-291367QV52"
  };
  const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);