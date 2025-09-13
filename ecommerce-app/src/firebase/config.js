import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
   apiKey: "AIzaSyDWOHYy2YbDinQHYceA1RKaVoOtEDL4c1A",
  authDomain: "proyectofinaljscanga.firebaseapp.com",
  projectId: "proyectofinaljscanga",
  storageBucket: "proyectofinaljscanga. appspot.com",
  messagingSenderId: "16692662215",
  appId: "1:16692662215:web:c3d927f84c54b4851f13e2",
  measurementId: "G-X3Z8FBC86Y"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };