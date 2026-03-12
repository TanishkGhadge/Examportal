import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import { getExamById, getQuestions, submitExam } from '../services/api';

export default function TakeExam() {
  const { id }   = useParams();
  const navigate = useNavigate();

  const [exam,      setExam]      = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers,   setAnswers]   = useState({});   // { questionId: "A" }
  const [timeLeft,  setTimeLeft]  = useState(0);    // seconds remaining
  const [submitted, setSubmitted] = useState(false);

  // ── Load exam & questions ──────────────────────────
  useEffect(() => {
    Promise.all([getExamById(id), getQuestions(id)])
      .then(([examRes, qRes]) => {
        setExam(examRes.data);
        setQuestions(qRes.data);
        setTimeLeft(examRes.data.durationMinutes * 60); // convert to seconds
      })
      .catch(() => toast.error('Failed to load exam'));
  }, [id]);

  // ── Auto-submit when time runs out ────────────────
  const handleSubmit = useCallback(async (auto = false) => {
    if (submitted) return;
    setSubmitted(true);

    const userId = localStorage.getItem('userId');
    const payload = {
      examId: parseInt(id),
      userId: parseInt(userId),
      answers: answers,         // { "1": "A", "2": "C", ... }
    };

    try {
      const res = await submitExam(payload);
      if (auto) toast.warning('⏰ Time up! Exam auto-submitted.');
      else      toast.success('✅ Exam submitted!');

      // Go to results page with the score data
      navigate('/results', { state: { result: res.data } });
    } catch {
      toast.error('Submission failed. Please try again.');
      setSubmitted(false);
    }
  }, [submitted, id, answers, navigate]);

  // ── Countdown timer ───────────────────────────────
  useEffect(() => {
    if (timeLeft <= 0 || submitted) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit(true); // auto submit!
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, submitted, handleSubmit]);

  // Format seconds → MM:SS
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const selectAnswer = (questionId, option) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  if (!exam) return <><Navbar /><p style={{padding:'2rem'}}>Loading...</p></>;

  const answered  = Object.keys(answers).length;
  const isSafe    = timeLeft > 60; // green timer if > 1 min left

  return (
    <>
      <Navbar />
      <div className="exam-container">

        {/* ── Timer bar ── */}
        <div className="timer-bar">
          <div>
            <strong>{exam.title}</strong>
            <p style={{fontSize:'13px', color:'#888', margin:0}}>
              {answered}/{questions.length} answered
            </p>
          </div>
          <div className={`timer ${isSafe ? 'safe' : ''}`}>
            ⏱ {formatTime(timeLeft)}
          </div>
        </div>

        {/* ── Questions ── */}
        {questions.map((q, index) => (
          <div key={q.id} className="card question-card">
            <h3>Q{index + 1}. {q.questionText}</h3>
            <div className="options">
              {['A','B','C','D'].map(letter => (
                <div key={letter}
                  className={`option ${answers[q.id] === letter ? 'selected' : ''}`}
                  onClick={() => selectAnswer(q.id, letter)}>
                  <span className="option-letter">{letter}</span>
                  {q[`option${letter}`]}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* ── Submit button ── */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <button className="btn btn-success"
            style={{ padding: '14px 40px', fontSize: '16px' }}
            onClick={() => handleSubmit(false)}
            disabled={submitted}>
            {submitted ? 'Submitting...' : '✅ Submit Exam'}
          </button>
        </div>

      </div>
    </>
  );
}