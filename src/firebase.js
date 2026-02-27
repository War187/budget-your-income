import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDhLOx5k7pDL6Ctd43Ka192B7U9PSfVULk",
  authDomain: "budget-your-income.firebaseapp.com",
  projectId: "budget-your-income",
  storageBucket: "budget-your-income.firebasestorage.app",
  messagingSenderId: "166246364392",
  appId: "1:166246364392:web:484c5879a4b1231b06455d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);