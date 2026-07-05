import express from 'express';
import { getStats, getTechnicianStats } from '../controllers/dashboard.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/stats', authorize('admin'), getStats);
router.get('/technician', authorize('technician'), getTechnicianStats);

export default router;
