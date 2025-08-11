import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import Constants from 'expo-constants';

const firebaseConfig = {
  apiKey: Constants.expoConfig?.extra?.firebaseApiKey || 'default-api-key', // Fallback to avoid undefined
  authDomain: Constants.expoConfig?.extra?.firebaseAuthDomain || 'default-auth-domain',
  projectId: Constants.expoConfig?.extra?.firebaseProjectId || 'default-project-id',
  storageBucket: Constants.expoConfig?.extra?.firebaseStorageBucket || 'default-storage-bucket',
  messagingSenderId: Constants.expoConfig?.extra?.firebaseMessagingSenderId || 'default-sender-id',
  appId: Constants.expoConfig?.extra?.firebaseAppId || 'default-app-id',
  measurementId: Constants.expoConfig?.extra?.firebaseMeasurementId || 'default-measurement-id',
};

if (!firebaseConfig.apiKey || !firebaseConfig.authDomain || !firebaseConfig.projectId) {
  console.error('Firebase configuration is incomplete. Check .env and app.config.js');
}

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);