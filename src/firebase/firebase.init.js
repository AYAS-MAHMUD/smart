// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB2gfoQXfNwGzTSUZrDjd1nkPpOXKZ9dzo",
  authDomain: "smartdeal-7ff17.firebaseapp.com",
  projectId: "smartdeal-7ff17",
  storageBucket: "smartdeal-7ff17.firebasestorage.app",
  messagingSenderId: "346202110415",
  appId: "1:346202110415:web:5843159e99584dfad7baba"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export {app,auth}