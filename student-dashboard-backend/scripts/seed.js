import 'dotenv/config';
import mongoose from 'mongoose';
import Course from '../models/Course.js';
import Quiz from '../models/Quiz.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/student-dashboard';

const courses = [
  { title: 'Introduction to JavaScript', description: 'Learn JS basics', instructor: 'Jane Doe', duration: '4 weeks', level: 'Beginner' },
  { title: 'React Fundamentals', description: 'Build UIs with React', instructor: 'John Smith', duration: '6 weeks', level: 'Intermediate' },
  { title: 'Node.js & Express', description: 'Backend development', instructor: 'Jane Doe', duration: '5 weeks', level: 'Intermediate' }
];

const quizQuestions = [
  { question: 'What is a variable?', options: ['A container for data', 'A function', 'A loop', 'A type'], correctAnswer: 0 },
  { question: 'Which keyword declares a constant?', options: ['var', 'let', 'const', 'fixed'], correctAnswer: 2 },
  { question: 'What does === mean?', options: ['Assignment', 'Strict equality', 'Approximate', 'Comparison'], correctAnswer: 1 }
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  await Course.deleteMany({});
  await Quiz.deleteMany({});
  const created = await Course.insertMany(courses);
  for (let i = 0; i < created.length; i++) {
    await Quiz.create({
      courseId: created[i]._id,
      questions: quizQuestions,
      totalMarks: quizQuestions.length * 10
    });
  }
  console.log('Seeded', created.length, 'courses and quizzes.');
  await mongoose.disconnect();
}

seed().catch((err) => { console.error(err); process.exit(1); });
