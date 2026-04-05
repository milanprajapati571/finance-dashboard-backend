import express from 'express';
import { createRecord, getRecords, deleteRecord } from '../controllers/recordController.js';
import { verifyToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, getRecords);
router.post('/', verifyToken, authorizeRoles('Admin'), createRecord);
router.delete('/:id', verifyToken, authorizeRoles('Admin'), deleteRecord);

export default router;