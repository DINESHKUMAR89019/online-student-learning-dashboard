import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchQuiz } from '../services/quizService.js';
import { submitQuiz } from '../services/quizService.js';

export default function Quiz() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchQuiz(courseId)
      .then(setQuiz)
      .catch(() => setQuiz(null))
      .finally(() => setLoading(false));
  }, [courseId]);

  const handleAnswer = (questionIndex, optionIndex) => {
    setAnswers((prev) => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const questions = quiz?.questions || [];
    const ansArray = questions.map((_, i) => answers[i] ?? -1);
    if (ansArray.some((a) => a < 0)) {
      setError('Please answer all questions.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const result = await submitQuiz(quiz._id, courseId, ansArray);
      navigate(`/courses/${courseId}/results`, { state: result });
    } catch (err) {
      setError(err.message || 'Submit failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div style={styles.center}>Loading quiz...</div>;
  if (!quiz) return <div style={styles.center}>Quiz not found for this course.</div>;

  const questions = quiz.questions || [];
  const allAnswered = questions.length > 0 && questions.every((_, i) => answers[i] !== undefined && answers[i] >= 0);

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>Quiz</h1>
      <p style={styles.meta}>Total questions: {questions.length}</p>
      <form onSubmit={handleSubmit}>
        {questions.map((q, qIdx) => (
          <div key={q._id} className="card" style={styles.questionCard}>
            <p style={styles.question}>{qIdx + 1}. {q.question}</p>
            <ul style={styles.options}>
              {(q.options || []).map((opt, oIdx) => (
                <li key={oIdx}>
                  <label style={styles.option}>
                    <input
                      type="radio"
                      name={`q-${qIdx}`}
                      checked={answers[qIdx] === oIdx}
                      onChange={() => handleAnswer(qIdx, oIdx)}
                    />
                    <span>{opt}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {error && <p className="error-msg">{error}</p>}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting || !allAnswered}
          style={styles.submit}
        >
          {submitting ? 'Submitting...' : 'Submit Quiz'}
        </button>
      </form>
    </div>
  );
}

const styles = {
  wrapper: { padding: '1.5rem' },
  center: { display: 'flex', justifyContent: 'center', padding: '2rem' },
  title: { marginBottom: '0.5rem', fontSize: '1.5rem' },
  meta: { color: 'var(--text-muted)', marginBottom: '1rem' },
  questionCard: { marginBottom: '1rem', padding: '1.25rem' },
  question: { marginBottom: '0.75rem', fontWeight: 500 },
  options: { listStyle: 'none' },
  option: { display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', cursor: 'pointer' },
  submit: { marginTop: '1rem' }
};
