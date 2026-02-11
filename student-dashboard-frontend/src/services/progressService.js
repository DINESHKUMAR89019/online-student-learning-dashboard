import { apiRequest } from './api.js';

export async function fetchProgress(studentId) {
  return apiRequest(`/progress/${studentId}`);
}

export async function updateProgress(courseId, completedLessons, totalLessons) {
  return apiRequest('/progress', {
    method: 'POST',
    body: JSON.stringify({ courseId, completedLessons, totalLessons })
  });
}
