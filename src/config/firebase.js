import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
} from "firebase/auth";

const firebaseConfig = {
  // Config your firebase here
  apiKey: "AIzaSyBN02DcHNTXa2by7NOTFHRmgLFd5LrF5Xw",
  authDomain: "busybuy-9b4ce.firebaseapp.com",
  projectId: "busybuy-9b4ce",
  storageBucket: "busybuy-9b4ce.firebasestorage.app",
  messagingSenderId: "468740517162",
  appId: "1:468740517162:web:cabdf9513633aed9b80253",
};

console.log(process.env);

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth();
setPersistence(auth, browserLocalPersistence);
export { db };
