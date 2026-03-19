import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { authRouter } from './routes/auth.routes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true, // Required for Auth.js cookies
}));
app.use(express.json());

// Auth routes (handles all /api/auth/* requests for Auth.js)
app.use('/api/auth', authRouter);

// Health check endpoint (useful for Cloud Run)
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Gavio API is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
