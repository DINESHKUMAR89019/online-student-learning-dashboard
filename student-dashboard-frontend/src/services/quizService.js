import { apiRequest } from './api.js';

export async function fetchQuiz(courseId) {
  return apiRequest(`/quiz/${courseId}`);
}

export async function submitQuiz(quizId, courseId, answers) {
  return apiRequest('/quiz/submit', {
    method: 'POST',
    body: JSON.stringify({ quizId, courseId, answers })
  });
}
