import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; 
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAOBSDqXkTkorqF0zMIVDNpQXth2DFas34",
  authDomain: "appnoticias-93eb7.firebaseapp.com",
  projectId: "appnoticias-93eb7",
  storageBucket: "appnoticias-93eb7.firebasestorage.app",
  messagingSenderId: "136321944781",
  appId: "1:136321944781:web:e9d7298e956ebde547ad84"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Inicializar y exportar servicios
export const auth = getAuth(app);  // autenticar
export const db = getFirestore(app); // base de datos
export const storage = getStorage(app); // archivos
export { app };