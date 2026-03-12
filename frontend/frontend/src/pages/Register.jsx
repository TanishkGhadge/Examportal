import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { registerUser } from '../services/api';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '', email: '', password: '', role: 'STUDENT'
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.password)
      return toast.error('Please fill all fields');

    try {
      const res = await registerUser(form);
      const { token, role, name, userId } = res.data;
      localStorage.setItem('token',  token);
      localStorage.setItem('role',   role);
      localStorage.setItem('name',   name);
      localStorage.setItem('userId', userId);

      toast.success('Account created!');
      navigate(role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <div className="card auth-box">
        <h2>Create Account 🚀</h2>
        <p>Join the exam portal today</p>

        <div className="form-group">
          <label>Full Name</label>
          <input name="name" placeholder="John Doe" onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input name="email" type="email"
            placeholder="you@email.com" onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input name="password" type="password"
            placeholder="••••••••" onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Register as</label>
          <select name="role" onChange={handleChange}>
            <option value="STUDENT">Student</option>
            <option value="ADMIN">Admin</option>
          </select>
        </div>

        <button className="btn btn-primary"
          style={{ width: '100%' }} onClick={handleSubmit}>
          Create Account
        </button>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}