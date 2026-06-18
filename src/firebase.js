import { getFirestore } from "firebase/firestore";

import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCPtBRrJguddQOq6esP2Oc9JPGY7iNK5eE",
  authDomain: "chatapp-f1db9.firebaseapp.com",
  projectId: "chatapp-f1db9",
  storageBucket: "chatapp-f1db9.firebasestorage.app",
  messagingSenderId: "376572580167",
  appId: "1:376572580167:web:fd3c84ae4253516cbefc62",
  measurementId: "G-YWSNSTN4RF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
const analytics = getAnalytics(app);