import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { getQuestions, addQuestion, deleteQuestion, getExamById } from '../services/api';

const blank = { questionText:'', optionA:'', optionB:'', optionC:'', optionD:'', correctAnswer:'A' };

export default function ManageQuestions() {
  const { examId } = useParams();
  const [exam,      setExam]      = useState(null);
  const [questions, setQuestions] = useState([]);
  const [form,      setForm]      = useState(blank);

  const load = () => {
    getExamById(examId).then(r => setExam(r.data));
    getQuestions(examId).then(r => setQuestions(r.data));
  };
  useEffect(() => { load(); }, [examId]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async () => {
    if (!form.questionText || !form.optionA || !form.optionB)
      return toast.error('Fill question and at least options A & B');
    try {
      await addQuestion({ ...form, examId: parseInt(examId) });
      toast.success('Question added!');
      setForm(blank);
      load();
    } catch { toast.error('Failed to add question'); }
  };

  const handleDelete = async (id) => {
    await deleteQuestion(id);
    toast.success('Question deleted');
    load();
  };

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <h1>Questions for: {exam?.title} 📝</h1>
        <p className="subtitle">{questions.length} question(s) added</p>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'2rem' }}>

          {/* Add question form */}
          <div className="card">
            <h3 style={{ marginBottom:'1rem' }}>Add New Question</h3>
            <div className="form-group">
              <label>Question Text</label>
              <textarea name="questionText" rows={3} value={form.questionText}
                placeholder="Enter your question..."
                onChange={handleChange}
                style={{padding:'10px',border:'1.5px solid #ddd',borderRadius:'8px'}}/>
            </div>
            {['A','B','C','D'].map(l => (
              <div className="form-group" key={l}>
                <label>Option {l}</label>
                <input name={`option${l}`} value={form[`option${l}`]}
                  placeholder={`Option ${l}`} onChange={handleChange} />
              </div>
            ))}
            <div className="form-group">
              <label>Correct Answer</label>
              <select name="correctAnswer" onChange={handleChange}>
                {['A','B','C','D'].map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <button className="btn btn-primary"
              style={{ width:'100%' }} onClick={handleAdd}>
              + Add Question
            </button>
          </div>

          {/* Question list */}
          <div>
            {questions.length === 0 && (
              <div className="card" style={{ textAlign:'center', padding:'2rem' }}>
                <p>No questions yet. Add your first one! 👈</p>
              </div>
            )}
            {questions.map((q, i) => (
              <div key={q.id} className="card" style={{ marginBottom:'1rem' }}>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <strong>Q{i + 1}. {q.questionText}</strong>
                  <button className="btn btn-danger"
                    style={{ padding:'4px 10px', fontSize:'12px' }}
                    onClick={() => handleDelete(q.id)}>✕</button>
                </div>
                <div style={{ marginTop:'0.5rem', color:'#666', fontSize:'14px' }}>
                  {['A','B','C','D'].map(l => (
                    <p key={l} style={{ color: q.correctAnswer === l ? '#22c55e' : '#666' }}>
                      {q.correctAnswer === l ? '✅' : '•'} {l}: {q[`option${l}`]}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}