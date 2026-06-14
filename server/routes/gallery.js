import express from 'express';
import {
  createGalleryItem,
  getGalleryByUserId,
  updateGalleryItem,
  deleteGalleryItem,
} from '../controllers/galleryController.js';

const router = express.Router();

router.post('/', createGalleryItem);
router.get('/user/:userId', getGalleryByUserId);
router.put('/:id', updateGalleryItem);
router.delete('/:id', deleteGalleryItem);

export default router;
