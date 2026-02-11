import { useParams, useNavigate, useLocation } from 'react-router-dom';

function getPerformanceLevel(percentage) {
  if (percentage >= 80) return { label: 'Excellent', color: 'var(--success)' };
  if (percentage >= 60) return { label: 'Good', color: '#3b82f6' };
  if (percentage >= 40) return { label: 'Average', color: 'var(--warning)' };
  return { label: 'Needs Improvement', color: 'var(--danger)' };
}

export default function Results() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const result = location.state;

  if (!result) {
    return (
      <div style={styles.wrapper}>
        <div className="card" style={styles.card}>
          <p>No result data. You may have arrived here directly.</p>
          <button type="button" className="btn btn-primary" onClick={() => navigate('/my-courses')} style={{ marginTop: '1rem' }}>
            Back to My Courses
          </button>
        </div>
      </div>
    );
  }

  const { score, totalMarks, percentage } = result;
  const perf = getPerformanceLevel(percentage ?? 0);

  return (
    <div style={styles.wrapper}>
      <div className="card" style={styles.card}>
        <h1 style={styles.title}>Quiz Results</h1>
        <p style={styles.score}>
          Score: <strong>{score}</strong> / {totalMarks}
        </p>
        <p style={{ ...styles.percentage, color: perf.color }}>{percentage}%</p>
        <p style={styles.perf}>{perf.label}</p>
        <div style={styles.actions}>
          <button type="button" className="btn btn-primary" onClick={() => navigate(`/courses/${courseId}/quiz`)}>
            Retake Quiz
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/my-courses')}>
            My Courses
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>
            Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { padding: '1.5rem' },
  card: { maxWidth: '400px', margin: '0 auto', padding: '1.5rem', textAlign: 'center' },
  title: { marginBottom: '1rem', fontSize: '1.5rem' },
  score: { marginBottom: '0.5rem' },
  percentage: { fontSize: '2rem', fontWeight: 700, marginBottom: '0.25rem' },
  perf: { color: 'var(--text-muted)', marginBottom: '1.5rem' },
  actions: { display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }
};
