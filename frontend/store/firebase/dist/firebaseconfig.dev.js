"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.signInWithGoogle = exports.db = exports.auth = void 0;

var _app = require("firebase/app");

var _auth = require("firebase/auth");

var _firestore = require("firebase/firestore");

// import { getAuth, GoogleAuthProvider } from "firebase/auth";
var firebaseConfig = {
  apiKey: "AIzaSyDFRk_i9vY-nzQsgkfaq2BVxiuVmMbOIxc",
  authDomain: "workcoholproject-main.firebaseapp.com",
  projectId: "workcoholproject-main",
  storageBucket: "workcoholproject-main.firebasestorage.app",
  messagingSenderId: "376185594465",
  appId: "1:376185594465:web:0fd0e0ee9115824875c020",
  measurementId: "G-4RVRVMJ6FB"
};
console.log(firebaseConfig);
var app = (0, _app.initializeApp)(firebaseConfig);
var auth = (0, _auth.getAuth)(app);
exports.auth = auth;
var db = (0, _firestore.getFirestore)(app);
exports.db = db;
var provider = new _auth.GoogleAuthProvider();

var signInWithGoogle = function signInWithGoogle() {
  return (0, _auth.signInWithPopup)(auth, provider);
};

exports.signInWithGoogle = signInWithGoogle;
//# sourceMappingURL=firebaseconfig.dev.js.map
