import express from 'express';
import {
  createAchievement,
  getAchievementsByUserId,
  updateAchievement,
  deleteAchievement,
} from '../controllers/achievementController.js';

const router = express.Router();

router.post('/', createAchievement);
router.get('/user/:userId', getAchievementsByUserId);
router.put('/:id', updateAchievement);
router.delete('/:id', deleteAchievement);

export default router;
