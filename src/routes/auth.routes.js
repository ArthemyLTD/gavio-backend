import express from 'express';
import { ExpressAuth } from '@auth/express';
import Google from '@auth/express/providers/google';

const router = express.Router();

const authConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  trustHost: true, // Required for secure deployment (e.g. proxy, Cloud Run)
  // Optional: Add Firebase Adapter for saving users to Firestore
  // adapter: FirestoreAdapter(db)
};

// Mount Auth.js routes directly
// The '/*' handles GET and POST for signin, signout, callback, etc.
// Express 5+ uses path-to-regexp which requires named wildcards or specific regex for catch-alls
router.use('/*', ExpressAuth(authConfig));

export { router as authRouter };
