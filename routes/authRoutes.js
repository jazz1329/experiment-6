import express from 'express';
import { login, getProfile } from '../controllers/authController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/login', login);

// Protected route that requires a JWT
router.get('/profile', verifyToken, getProfile);

export default router;
