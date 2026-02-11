import Progress from '../models/Progress.js';

export const updateProgress = async (req, res) => {
  try {
    const { courseId, completedLessons, totalLessons } = req.body;
    const studentId = req.user._id;
    if (!courseId) return res.status(400).json({ message: 'Course ID required' });
    let progress = await Progress.findOne({ studentId, courseId });
    if (!progress) {
      progress = await Progress.create({
        studentId,
        courseId,
        completedLessons: completedLessons ?? 0,
        totalLessons: totalLessons ?? 10
      });
    } else {
      if (completedLessons != null) progress.completedLessons = completedLessons;
      if (totalLessons != null) progress.totalLessons = totalLessons;
    }
    progress.progressPercentage = progress.totalLessons > 0
      ? Math.round((progress.completedLessons / progress.totalLessons) * 100)
      : 0;
    await progress.save();
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const getStudentProgress = async (req, res) => {
  try {
    const studentId = req.params.studentId;
    const progressList = await Progress.find({ studentId }).populate('courseId');
    res.json(progressList);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};
