import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { loginUser } from '../services/api';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.email || !form.password)
      return toast.error('Please fill all fields');

    setLoading(true);
    try {
      const res = await loginUser(form);
      const { token, role, name, userId } = res.data;

      // Save to localStorage
      localStorage.setItem('token',  token);
      localStorage.setItem('role',   role);
      localStorage.setItem('name',   name);
      localStorage.setItem('userId', userId);

      toast.success(`Welcome back, ${name}!`);
      navigate(role === 'ADMIN' ? '/admin' : '/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="card auth-box">
        <h2>Welcome Back 👋</h2>
        <p>Login to your account</p>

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

        <button className="btn btn-primary"
          style={{ width: '100%' }}
          onClick={handleSubmit} disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p className="auth-link">
          No account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}