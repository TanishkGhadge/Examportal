import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { getAllExams, deleteExam } from '../services/api';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);

  const load = () => getAllExams().then(r => setExams(r.data));
  useEffect(() => { load(); }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this exam?')) return;
    await deleteExam(id);
    toast.success('Exam deleted');
    load();
  };

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem' }}>
          <div>
            <h1>Admin Dashboard 🛠️</h1>
            <p className="subtitle">Manage all exams</p>
          </div>
          <button className="btn btn-primary"
            onClick={() => navigate('/admin/create-exam')}>
            + New Exam
          </button>
        </div>

        <div className="card">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Duration</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {exams.map(exam => (
                  <tr key={exam.id}>
                    <td><strong>{exam.title}</strong><br/>
                      <span style={{color:'#999',fontSize:'13px'}}>{exam.description}</span>
                    </td>
                    <td>{exam.durationMinutes} min</td>
                    <td>
                      <span className={`badge ${exam.active ? 'badge-green' : 'badge-gray'}`}>
                        {exam.active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ display:'flex', gap:'8px' }}>
                      <button className="btn btn-outline"
                        onClick={() => navigate(`/admin/questions/${exam.id}`)}>
                        Questions
                      </button>
                      <button className="btn btn-danger"
                        onClick={() => handleDelete(exam.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}