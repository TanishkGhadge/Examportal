import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { getMyResults } from '../services/api';

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const freshResult = location.state?.result;

  const [results, setResults] = useState([]);
  const userId = localStorage.getItem('userId');
  const userRole = localStorage.getItem('role');

  useEffect(() => {
    if (userId) {
      getMyResults(userId)
        .then(res => setResults(Array.isArray(res.data) ? res.data : []))
        .catch(err => {
          console.error('Failed to load results:', err);
          setResults([]);
        });
    }
  }, [userId]);

  const percent = (r) => Math.round((r.score / r.totalQuestions) * 100);
  const grade   = (p) => p >= 90 ? '🏆 A' : p >= 70 ? '🥈 B' : p >= 50 ? '🥉 C' : '❌ F';

  const handleBackToDashboard = () => {
    const destination = userRole === 'ADMIN' ? '/admin' : '/dashboard';
    navigate(destination);
  };

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <h1>My Results 📊</h1>
        <p className="subtitle">All your exam history</p>

        {freshResult && (
          <div className="card result-card" style={{ marginBottom: '2rem' }}>
            <div className="score-circle">
              <span className="score-num">{percent(freshResult)}%</span>
              <span className="score-label">Your Score</span>
            </div>
            <h2>{grade(percent(freshResult))}</h2>
            <p style={{ color: '#888', marginTop: '0.5rem' }}>
              You got <strong>{freshResult.score}</strong> out of{' '}
              <strong>{freshResult.totalQuestions}</strong> correct
            </p>
            <button className="btn btn-outline"
              style={{ marginTop: '1.5rem' }}
              onClick={handleBackToDashboard}>
              Back to Exams
            </button>
          </div>
        )}

        <div className="result-list">
          {results.map(r => (
            <div key={r.id} className="result-item">
              <div>
                <strong>{r.exam?.title}</strong>
                <p style={{ color: '#999', fontSize: '13px', margin: 0 }}>
                  {new Date(r.takenAt).toLocaleString()}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <strong style={{ fontSize: '1.2rem' }}>{percent(r)}%</strong>
                <p style={{ margin: 0, color: '#888', fontSize: '13px' }}>
                  {r.score}/{r.totalQuestions} &nbsp;{grade(percent(r))}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
