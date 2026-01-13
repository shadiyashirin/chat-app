import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔴 TEMPORARY DUMMY CONFIG (SAFE)
const firebaseConfig = {
  apiKey: "AIzaSyCQwX9q1CajiLai_R7HUqJatCn3dZjzGAM",
  authDomain: "lets-chat-8056e.firebaseapp.com",
  projectId: "lets-chat-8056e",
};

// 🔴 Initialize Firebase ONCE
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

// 🔴 Export Firestore instance
export const db = getFirestore(app);
