import express from 'express';
import {
  createSurvey,
  getSurveys,
  getSurvey,
  updateSurvey,
  assignSurveyTechnician,
  completeSurvey
} from '../controllers/survey.controller.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/', createSurvey);
router.get('/', getSurveys);
router.get('/:id', getSurvey);
router.put('/:id', authorize('admin'), updateSurvey);
router.put('/:id/assign', authorize('admin'), assignSurveyTechnician);
router.put('/:id/complete', authorize('technician', 'admin'), completeSurvey);

export default router;
