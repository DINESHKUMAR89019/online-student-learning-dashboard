import express from 'express';
import { enrollCourse, getEnrollmentsByStudent } from '../controllers/courseController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', protect, enrollCourse);
router.get('/:studentId', protect, getEnrollmentsByStudent);

export default router;
