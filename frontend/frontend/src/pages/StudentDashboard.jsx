import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { getActiveExams } from '../services/api';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [exams, setExams]     = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getActiveExams()
      .then(res => setExams(res.data))
      .catch(() => toast.error('Failed to load exams'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <h1>Available Exams 📋</h1>
        <p className="subtitle">Choose an exam to get started</p>

        {loading && <p>Loading exams...</p>}

        {!loading && exams.length === 0 && (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <p style={{ fontSize: '3rem' }}>📭</p>
            <p>No exams available right now. Check back later!</p>
          </div>
        )}

        <div className="grid">
          {exams.map(exam => (
            <div key={exam.id} className="exam-card">
              <h3>{exam.title}</h3>
              <p>{exam.description}</p>
              <p className="meta">⏱ {exam.durationMinutes} minutes</p>
              <button className="btn btn-primary"
                onClick={() => navigate(`/exam/${exam.id}`)}>
                Start Exam →
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}