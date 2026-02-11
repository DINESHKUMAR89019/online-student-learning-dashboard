import express from 'express';
import { updateProgress, getStudentProgress } from '../controllers/progressController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:studentId', protect, getStudentProgress);
router.post('/', protect, updateProgress);

export default router;
