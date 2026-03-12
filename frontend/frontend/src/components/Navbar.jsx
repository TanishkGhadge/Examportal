import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate  = useNavigate();
  const role      = localStorage.getItem('role');
  const name      = localStorage.getItem('name');

  const logout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="logo">📝 ExamPortal</div>
      <div className="nav-links">
        <span>👋 {name}</span>
        {role === 'ADMIN' ? (
          <>
            <Link to="/admin">Dashboard</Link>
            <Link to="/admin/create-exam">New Exam</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard">Exams</Link>
            <Link to="/results">My Results</Link>
          </>
        )}
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}