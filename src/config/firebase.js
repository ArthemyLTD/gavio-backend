import admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

// Initialize Firebase Admin
// In production on Google Cloud Run, it automatically uses Application Default Credentials.
// For local development, set GOOGLE_APPLICATION_CREDENTIALS in your .env pointing to your service account key file.
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    // databaseURL: process.env.FIREBASE_DATABASE_URL
  });
}

export const db = admin.firestore();
export const auth = admin.auth();
