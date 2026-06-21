import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyD1zcxWsYi0qIBpiDTeDZJqq5y2VHEN97Y",
  authDomain: "tienda-react-28014.firebaseapp.com",
  projectId: "tienda-react-28014",
  storageBucket: "tienda-react-28014.firebasestorage.app",
  messagingSenderId: "227243041866",
  appId: "1:227243041866:web:d9ab9c61a501f00ae7f2b3"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
