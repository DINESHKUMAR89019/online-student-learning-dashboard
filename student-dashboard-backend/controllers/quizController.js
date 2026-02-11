import Quiz from '../models/Quiz.js';
import Progress from '../models/Progress.js';

export const addQuiz = async (req, res) => {
  try {
    const { courseId, questions, totalMarks } = req.body;
    const total = totalMarks ?? (questions?.length ? questions.length * 10 : 0);
    const quiz = await Quiz.create({ courseId, questions: questions || [], totalMarks: total });
    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const getQuizByCourse = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({ courseId: req.params.courseId });
    if (!quiz) return res.status(404).json({ message: 'Quiz not found for this course' });
    const sanitized = {
      _id: quiz._id,
      courseId: quiz.courseId,
      totalMarks: quiz.totalMarks,
      questions: quiz.questions.map((q, i) => ({
        _id: q._id,
        question: q.question,
        options: q.options,
        questionIndex: i
      }))
    };
    res.json(sanitized);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};

export const submitQuiz = async (req, res) => {
  try {
    const { quizId, courseId, answers } = req.body;
    const studentId = req.user._id;
    const quiz = await Quiz.findById(quizId);
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
    let score = 0;
    const maxMarks = quiz.questions.length * 10;
    quiz.questions.forEach((q, i) => {
      if (Number(answers[i]) === q.correctAnswer) score += 10;
    });
    const percentage = maxMarks > 0 ? Math.round((score / maxMarks) * 100) : 0;
    let progress = await Progress.findOne({ studentId, courseId });
    if (!progress) {
      progress = await Progress.create({ studentId, courseId, totalLessons: 10 });
    }
    progress.quizScore = score;
    progress.progressPercentage = Math.round(
      ((progress.completedLessons / progress.totalLessons) * 50) + (percentage * 0.5)
    );
    await progress.save();
    res.json({
      score,
      totalMarks: maxMarks,
      percentage,
      message: 'Quiz submitted successfully'
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error' });
  }
};
