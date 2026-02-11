import mongoose from 'mongoose';

const progressSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  courseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  completedLessons: { type: Number, default: 0 },
  totalLessons: { type: Number, default: 10 },
  quizScore: { type: Number, default: 0 },
  progressPercentage: { type: Number, default: 0 }
}, { timestamps: true });

progressSchema.index({ studentId: 1, courseId: 1 }, { unique: true });

export default mongoose.model('Progress', progressSchema);
