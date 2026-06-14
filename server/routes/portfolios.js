import express from 'express';
import {
  createPortfolio,
  getPortfolioByUserId,
  createProject,
  getProjectsByUserId,
  updateProject,
  deleteProject,
  updatePortfolio,
} from '../controllers/portfolioController.js';

const router = express.Router();

router.post('/', createPortfolio);
router.get('/user/:userId', getPortfolioByUserId);
router.put('/:id', updatePortfolio);
router.post('/project', createProject);
router.get('/projects/user/:userId', getProjectsByUserId);
router.put('/project/:id', updateProject);
router.delete('/project/:id', deleteProject);

export default router;
