import express from 'express';
import {
  createEnquiry,
  getEnquiries,
  getEnquiry,
  respondToEnquiry,
  deleteEnquiry
} from '../controllers/enquiry.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', createEnquiry);
router.get('/', protect, authorize('admin'), getEnquiries);
router.get('/:id', protect, authorize('admin'), getEnquiry);
router.put('/:id/respond', protect, authorize('admin'), respondToEnquiry);
router.delete('/:id', protect, authorize('admin'), deleteEnquiry);

export default router;
