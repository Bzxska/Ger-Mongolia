import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';

export const BOOTSTRAP_ADMIN_EMAIL = 'baasankhuu1470@gmail.com';

const firebaseConfig = {
  apiKey: 'AIzaSyDod9GbjrWK-JW_WKVcMmArC1WrlZHcBj0',
  authDomain: 'germongolia-70a33.firebaseapp.com',
  projectId: 'germongolia-70a33',
  storageBucket: 'germongolia-70a33.firebasestorage.app',
  messagingSenderId: '15259739180',
  appId: '1:15259739180:web:5db7543fb56e3ea26edd89',
  measurementId: 'G-V6F6XGKR2Y',
};

export const FIRESTORE_DATABASE_ID =
  'ai-studio-germongolia-76a0e4e5-edb3-41d7-af14-c72d238daec7';

export const firebaseApp = initializeApp(firebaseConfig);
export const db = getFirestore(firebaseApp, FIRESTORE_DATABASE_ID);
export const auth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

let connectionTested = false;

export async function testFirestoreConnection(): Promise<void> {
  if (connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (
      error instanceof Error &&
      error.message.toLowerCase().includes('the client is offline')
    ) {
      console.error(
        'Please check your Firebase configuration: Firestore client reported offline.'
      );
    }
    // Permission-denied or not-found confirms live server reachability.
  }
}

void testFirestoreConnection();
