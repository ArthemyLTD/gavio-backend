import express from 'express';
import { ExpressAuth } from '@auth/express';
import Google from '@auth/express/providers/google';
import { FirestoreAdapter } from '@auth/firebase-adapter';
import { db } from '../config/firebase.js';

const router = express.Router();

const authConfig = {
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
  ],
  trustHost: true, // Required for secure deployment (e.g. proxy, Cloud Run)
  adapter: FirestoreAdapter(db),
  secret: process.env.AUTH_SECRET,
};

// Mount Auth.js routes directly
// The '/*' handles GET and POST for signin, signout, callback, etc.
// Express 5+ uses path-to-regexp which requires named wildcards or specific regex for catch-alls
router.use('/*', ExpressAuth(authConfig));

export { router as authRouter };
