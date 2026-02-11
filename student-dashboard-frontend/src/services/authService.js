import { apiRequest } from './api.js';

export function storeToken(token) {
  if (token) localStorage.setItem('token', token);
}

export function getStoredToken() {
  return localStorage.getItem('token');
}

export function removeToken() {
  localStorage.removeItem('token');
}

export async function login(email, password) {
  const data = await apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password })
  });
  storeToken(data.token);
  return data;
}

export async function register(name, email, password, role = 'STUDENT') {
  const data = await apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, role })
  });
  storeToken(data.token);
  return data;
}

export async function logout() {
  try {
    await apiRequest('/auth/logout', { method: 'POST' });
  } finally {
    removeToken();
  }
}
