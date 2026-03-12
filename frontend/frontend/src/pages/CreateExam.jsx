import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { createExam } from '../services/api';

export default function CreateExam() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '', description: '', durationMinutes: 30, active: true
  });

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleSubmit = async () => {
    if (!form.title) return toast.error('Title is required');
    try {
      const res = await createExam(form);
      toast.success('Exam created!');
      navigate(`/admin/questions/${res.data.id}`);
    } catch {
      toast.error('Failed to create exam');
    }
  };

  return (
    <>
      <Navbar />
      <div className="dashboard" style={{ maxWidth: '600px' }}>
        <h1>Create New Exam ✏️</h1>
        <p className="subtitle">Fill in the exam details</p>

        <div className="card">
          <div className="form-group">
            <label>Exam Title</label>
            <input name="title" placeholder="e.g. Java Basics Quiz"
              onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" rows={3}
              placeholder="What is this exam about?"
              onChange={handleChange}
              style={{padding:'10px',border:'1.5px solid #ddd',borderRadius:'8px'}}/>
          </div>
          <div className="form-group">
            <label>Duration (minutes)</label>
            <input name="durationMinutes" type="number"
              defaultValue={30} onChange={handleChange} />
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'1.5rem' }}>
            <input type="checkbox" name="active"
              defaultChecked onChange={handleChange} />
            <label>Make exam active (visible to students)</label>
          </div>
          <button className="btn btn-primary"
            style={{ width:'100%' }} onClick={handleSubmit}>
            Create Exam & Add Questions →
          </button>
        </div>
      </div>
    </>
  );
}