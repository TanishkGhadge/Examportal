import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Login             from './pages/Login';
import Register          from './pages/Register';
import StudentDashboard  from './pages/StudentDashboard';
import TakeExam          from './pages/TakeExam';
import Results           from './pages/Results';
import AdminDashboard    from './pages/AdminDashboard';
import CreateExam        from './pages/CreateExam';
import ManageQuestions   from './pages/ManageQuestions';
import PrivateRoute      from './components/PrivateRoute';

export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>
        {/* Public routes */}
        <Route path="/login"    element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/"         element={<Navigate to="/login" />} />

        {/* Student routes */}
        <Route path="/dashboard" element={
          <PrivateRoute role="STUDENT"><StudentDashboard /></PrivateRoute>
        }/>
        <Route path="/exam/:id" element={
          <PrivateRoute role="STUDENT"><TakeExam /></PrivateRoute>
        }/>
        <Route path="/results" element={
          <PrivateRoute role="STUDENT"><Results /></PrivateRoute>
        }/>

        {/* Admin routes */}
        <Route path="/admin" element={
          <PrivateRoute role="ADMIN"><AdminDashboard /></PrivateRoute>
        }/>
        <Route path="/admin/create-exam" element={
          <PrivateRoute role="ADMIN"><CreateExam /></PrivateRoute>
        }/>
        <Route path="/admin/questions/:examId" element={
          <PrivateRoute role="ADMIN"><ManageQuestions /></PrivateRoute>
        }/>
      </Routes>
    </BrowserRouter>
  );
}