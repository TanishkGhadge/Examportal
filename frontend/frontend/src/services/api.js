import axios from 'axios';

// Base URL of our Spring Boot backend
const API = axios.create({
  baseURL: 'http://localhost:8081/api', // ← must be 8081
});

// Automatically attach the JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── AUTH ───────────────────────────────────────
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser    = (data) => API.post('/auth/login', data);

// ─── EXAMS ──────────────────────────────────────
export const getActiveExams = ()     => API.get('/exams/active');
export const getAllExams     = ()     => API.get('/exams');
export const getExamById    = (id)   => API.get(`/exams/${id}`);
export const createExam     = (data) => API.post('/exams', data);
export const deleteExam     = (id)   => API.delete(`/exams/${id}`);

// ─── QUESTIONS ──────────────────────────────────
export const getQuestions    = (examId) => API.get(`/questions/exam/${examId}`);
export const addQuestion     = (data)   => API.post('/questions', data);
export const deleteQuestion  = (id)     => API.delete(`/questions/${id}`);

// ─── RESULTS ────────────────────────────────────
export const submitExam      = (data)   => API.post('/results/submit', data);
export const getMyResults    = (userId) => API.get(`/results/user/${userId}`);
export const getExamResults  = (examId) => API.get(`/results/exam/${examId}`);