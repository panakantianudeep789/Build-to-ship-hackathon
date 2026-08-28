import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('docshield_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
};

export const caseAPI = {
  getCases: () => api.get('/cases'),
  getDemoCase: () => api.get('/cases/demo'),
  createCase: (data) => api.post('/cases', data),
  getCaseById: (id) => api.get(`/cases/${id}`),
  deleteCase: (id) => api.delete(`/cases/${id}`),
  uploadDocuments: (caseId, formData) =>
    api.post(`/cases/${caseId}/documents`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  analyzeCase: (caseId) => api.post(`/cases/${caseId}/analyze`),
  getCaseStatus: (caseId) => api.get(`/cases/${caseId}/status`),
  getReport: (caseId) => api.get(`/cases/${caseId}/report`),
  generateReport: (caseId) => api.post(`/cases/${caseId}/report`),
};
