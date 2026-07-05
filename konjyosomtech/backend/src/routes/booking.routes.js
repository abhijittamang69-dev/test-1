import express from 'express';
import {
  createBooking,
  getBookings,
  getBooking,
  updateStatus,
  assignTechnician,
  addReview
} from '../controllers/booking.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/', createBooking);
router.get('/', getBookings);
router.get('/:id', getBooking);
router.put('/:id/status', updateStatus);
router.put('/:id/assign', authorize('admin'), assignTechnician);
router.put('/:id/review', authorize('customer'), addReview);

export default router;
