// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getDatabase } from "firebase/database"; // ✅ Make sure this line exists
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAZymCeyz4eMYi9icBLJBxb_J_4XVyIKGc",
  authDomain: "reyn-chatbot.firebaseapp.com",
  databaseURL: "https://reyn-chatbot-default-rtdb.firebaseio.com",
  projectId: "reyn-chatbot",
  storageBucket: "reyn-chatbot.firebasestorage.app",
  messagingSenderId: "150405141826",
  appId: "1:150405141826:web:314bbdf04350a83d4a64db",
  measurementId: "G-WHV4P3FTZ2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Export the database
export const db = getDatabase(app);