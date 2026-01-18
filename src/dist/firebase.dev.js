"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.db = void 0;

var _app = require("firebase/app");

var _analytics = require("firebase/analytics");

var _database = require("firebase/database");

// Import the functions you need from the SDKs you need
// ✅ Make sure this line exists
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
var firebaseConfig = {
  apiKey: "AIzaSyAZymCeyz4eMYi9icBLJBxb_J_4XVyIKGc",
  authDomain: "reyn-chatbot.firebaseapp.com",
  databaseURL: "https://reyn-chatbot-default-rtdb.firebaseio.com",
  projectId: "reyn-chatbot",
  storageBucket: "reyn-chatbot.firebasestorage.app",
  messagingSenderId: "150405141826",
  appId: "1:150405141826:web:314bbdf04350a83d4a64db",
  measurementId: "G-WHV4P3FTZ2"
}; // Initialize Firebase

var app = (0, _app.initializeApp)(firebaseConfig);
var analytics = (0, _analytics.getAnalytics)(app); // Export the database

var db = (0, _database.getDatabase)(app);
exports.db = db;
//# sourceMappingURL=firebase.dev.js.map
