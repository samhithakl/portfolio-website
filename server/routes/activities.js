import express from 'express';
import {
  createActivity,
  getActivitiesByUserId,
  updateActivity,
  deleteActivity,
} from '../controllers/activityController.js';

const router = express.Router();

router.post('/', createActivity);
router.get('/user/:userId', getActivitiesByUserId);
router.put('/:id', updateActivity);
router.delete('/:id', deleteActivity);

export default router;
