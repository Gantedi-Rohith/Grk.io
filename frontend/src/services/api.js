import axios from 'axios';

const API_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8002';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Auth APIs
export const authAPI = {
  login: (username, password) => api.post('/auth/login', { username, password }),
  changePassword: (currentPassword, newPassword) => 
    api.post('/auth/change-password', { currentPassword, newPassword })
};

// Portfolio APIs
export const portfolioAPI = {
  getAll: () => api.get('/portfolio'),
  updatePersonalInfo: (data) => api.put('/portfolio/personal-info', data),
  updateStats: (data) => api.put('/portfolio/stats', data)
};

// Skills APIs
export const skillsAPI = {
  getAll: () => api.get('/portfolio/skills'),
  create: (data) => api.post('/portfolio/skills', data),
  update: (name, data) => api.put(`/portfolio/skills/${name}`, data),
  delete: (name) => api.delete(`/portfolio/skills/${name}`)
};

// Experience APIs
export const experienceAPI = {
  getAll: () => api.get('/portfolio/experience'),
  create: (data) => api.post('/portfolio/experience', data),
  update: (id, data) => api.put(`/portfolio/experience/${id}`, data),
  delete: (id) => api.delete(`/portfolio/experience/${id}`)
};

// Projects APIs
export const projectsAPI = {
  getAll: () => api.get('/portfolio/projects'),
  create: (data) => api.post('/portfolio/projects', data),
  update: (id, data) => api.put(`/portfolio/projects/${id}`, data),
  delete: (id) => api.delete(`/portfolio/projects/${id}`)
};

// Services APIs
export const servicesAPI = {
  getAll: () => api.get('/portfolio/services'),
  create: (data) => api.post('/portfolio/services', data),
  update: (id, data) => api.put(`/portfolio/services/${id}`, data),
  delete: (id) => api.delete(`/portfolio/services/${id}`)
};

// Education APIs
export const educationAPI = {
  getAll: () => api.get('/portfolio/education'),
  create: (data) => api.post('/portfolio/education', data),
  update: (id, data) => api.put(`/portfolio/education/${id}`, data),
  delete: (id) => api.delete(`/portfolio/education/${id}`)
};

export default api;
