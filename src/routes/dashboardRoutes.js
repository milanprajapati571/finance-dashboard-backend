import express from 'express';
import { getSummary } from '../controllers/dashboardController.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/summary', verifyToken, authorizeRoles('Analyst', 'Admin'), getSummary);

export default router;