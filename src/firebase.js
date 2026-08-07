import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyBa8LGhlMgp_d5IYaXpepJ8xUaAMudwmvU',
  authDomain: 'sweetcake-503d7.firebaseapp.com',
  projectId: 'sweetcake-503d7',
  storageBucket: 'sweetcake-503d7.firebasestorage.app',
  messagingSenderId: '220239565884',
  appId: '1:220239565884:web:998235f0fd734199c3a369',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
const db = getFirestore(app);

export { auth, googleProvider, db };