import axios from 'axios';

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User API
export const userAPI = {
  create: (data) => apiClient.post('/users', data),
  getAll: () => apiClient.get('/users'),
  getById: (id) => apiClient.get(`/users/${id}`),
  update: (id, data) => apiClient.put(`/users/${id}`, data),
  delete: (id) => apiClient.delete(`/users/${id}`),
};

// Resume API
export const resumeAPI = {
  create: (data) => apiClient.post('/resumes', data),
  getByUserId: (userId) => apiClient.get(`/resumes/user/${userId}`),
  update: (id, data) => apiClient.put(`/resumes/${id}`, data),
  delete: (id) => apiClient.delete(`/resumes/${id}`),
};

// Portfolio API
export const portfolioAPI = {
  create: (data) => apiClient.post('/portfolios', data),
  getByUserId: (userId) => apiClient.get(`/portfolios/user/${userId}`),
  update: (id, data) => apiClient.put(`/portfolios/${id}`, data),
  createProject: (data) => apiClient.post('/portfolios/project', data),
  getProjectsByUserId: (userId) => apiClient.get(`/portfolios/projects/user/${userId}`),
  updateProject: (id, data) => apiClient.put(`/portfolios/project/${id}`, data),
  deleteProject: (id) => apiClient.delete(`/portfolios/project/${id}`),
};

// Achievement API
export const achievementAPI = {
  create: (data) => apiClient.post('/achievements', data),
  getByUserId: (userId) => apiClient.get(`/achievements/user/${userId}`),
  update: (id, data) => apiClient.put(`/achievements/${id}`, data),
  delete: (id) => apiClient.delete(`/achievements/${id}`),
};

// Activity API
export const activityAPI = {
  create: (data) => apiClient.post('/activities', data),
  getByUserId: (userId) => apiClient.get(`/activities/user/${userId}`),
  update: (id, data) => apiClient.put(`/activities/${id}`, data),
  delete: (id) => apiClient.delete(`/activities/${id}`),
};

// Gallery API
export const galleryAPI = {
  create: (data) => apiClient.post('/gallery', data),
  getByUserId: (userId) => apiClient.get(`/gallery/user/${userId}`),
  update: (id, data) => apiClient.put(`/gallery/${id}`, data),
  delete: (id) => apiClient.delete(`/gallery/${id}`),
};

export default apiClient;
