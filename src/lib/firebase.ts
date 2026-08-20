import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer,
  collection,
  onSnapshot,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  return errInfo;
}

// Test connection on boot
export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn('Firebase client is offline or connecting...');
    }
  }
}

testConnection();

let firestoreQuotaExceeded = true;

export async function safeSetDoc(docRef: any, data: any, options?: any) {
  if (firestoreQuotaExceeded) return;
  try {
    if (options) {
      await setDoc(docRef, data, options);
    } else {
      await setDoc(docRef, data);
    }
  } catch (err: any) {
    const msg = err?.message || String(err);
    if (msg.includes('resource-exhausted') || msg.includes('Quota exceeded') || msg.includes('quota metric')) {
      firestoreQuotaExceeded = true;
      console.warn('Firestore daily quota exceeded. Running in offline/localStorage mode.');
    }
  }
}

export async function safeUpdateDoc(docRef: any, data: any) {
  if (firestoreQuotaExceeded) return;
  try {
    await updateDoc(docRef, data);
  } catch (err: any) {
    const msg = err?.message || String(err);
    if (msg.includes('resource-exhausted') || msg.includes('Quota exceeded') || msg.includes('quota metric')) {
      firestoreQuotaExceeded = true;
      console.warn('Firestore daily quota exceeded. Running in offline/localStorage mode.');
    }
  }
}

export async function safeDeleteDoc(docRef: any) {
  if (firestoreQuotaExceeded) return;
  try {
    await deleteDoc(docRef);
  } catch (err: any) {
    const msg = err?.message || String(err);
    if (msg.includes('resource-exhausted') || msg.includes('Quota exceeded') || msg.includes('quota metric')) {
      firestoreQuotaExceeded = true;
      console.warn('Firestore daily quota exceeded. Running in offline/localStorage mode.');
    }
  }
}

