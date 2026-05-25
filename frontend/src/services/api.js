import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

export const medicineAPI = {
  getAll: () => api.get('/medicines'),
  create: (data) => api.post('/medicines', data),
  update: (id, data) => api.put(`/medicines/${id}`, data),
  delete: (id) => api.delete(`/medicines/${id}`),
};

export const reminderAPI = {
  getAll: (status) => api.get('/reminders', { params: status ? { status } : {} }),
  create: (data) => api.post('/reminders', data),
  update: (id, data) => api.put(`/reminders/${id}`, data),
  delete: (id) => api.delete(`/reminders/${id}`),
  getUpcoming: () => api.get('/reminders/upcoming'),
  getToday: () => api.get('/reminders/today'),
  getStats: () => api.get('/reminders/stats'),
};

export const emergencyAPI = {
  getContacts: () => api.get('/emergency/contacts'),
  addContact: (data) => api.post('/emergency/contacts', data),
  updateContact: (id, data) => api.put(`/emergency/contacts/${id}`, data),
  deleteContact: (id) => api.delete(`/emergency/contacts/${id}`),
  triggerSOS: (data) => api.post('/emergency/sos', data),
};

export const prescriptionAPI = {
  getAll: () => api.get('/prescriptions'),
  upload: (formData) => api.post('/prescriptions', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  download: (id) => api.get(`/prescriptions/${id}`, { responseType: 'blob' }),
  delete: (id) => api.delete(`/prescriptions/${id}`),
};

export const adminAPI = {
  getUsers: () => api.get('/admin/users'),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getAnalytics: () => api.get('/admin/analytics'),
};

export const chatbotAPI = {
  send: (message) => api.post('/chatbot', { message }),
};

export default api;
