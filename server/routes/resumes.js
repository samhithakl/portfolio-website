import express from 'express';
import {
  createResume,
  getResumeByUserId,
  updateResume,
  deleteResume,
} from '../controllers/resumeController.js';

const router = express.Router();

router.post('/', createResume);
router.get('/user/:userId', getResumeByUserId);
router.put('/:id', updateResume);
router.delete('/:id', deleteResume);

export default router;
