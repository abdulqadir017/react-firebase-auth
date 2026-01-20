import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyBb7AjMo2C4ufjlto46OUEhNY65mYiz9qc",
  authDomain: "first-project-f11fd.firebaseapp.com",
  projectId: "first-project-f11fd",
  storageBucket: "first-project-f11fd.firebasestorage.app",
  messagingSenderId: "635972533356",
  appId: "1:635972533356:web:d1d302e18da3a46f9fac49"
};


// const app = initializeApp(firebaseConfig);
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);