import express from 'express';
import { addQuiz, getQuizByCourse, submitQuiz } from '../controllers/quizController.js';
import { protect } from '../middleware/authMiddleware.js';
import { adminOnly } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/:courseId', protect, getQuizByCourse);
router.post('/', protect, adminOnly, addQuiz);
router.post('/submit', protect, submitQuiz);

export default router;
