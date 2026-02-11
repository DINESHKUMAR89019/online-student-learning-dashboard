import { apiRequest } from './api.js';

export async function fetchCourses() {
  return apiRequest('/courses');
}

export async function getCourseById(id) {
  return apiRequest(`/courses/${id}`);
}

export async function enrollCourse(courseId) {
  return apiRequest('/enroll', {
    method: 'POST',
    body: JSON.stringify({ courseId })
  });
}

export async function getMyCourses(studentId) {
  return apiRequest(`/enroll/${studentId}`);
}
