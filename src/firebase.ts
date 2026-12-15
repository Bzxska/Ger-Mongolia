import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

export const BOOTSTRAP_ADMIN_EMAIL = 'baasankhuu1470@gmail.com';

export const FIRESTORE_DATABASE_ID = firebaseConfig.firestoreDatabaseId;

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
