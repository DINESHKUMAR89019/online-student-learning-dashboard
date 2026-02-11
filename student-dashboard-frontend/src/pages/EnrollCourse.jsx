import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function EnrollCourse() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div style={styles.wrapper}>
      <div className="card" style={styles.card}>
        <h1 style={styles.title}>Enroll in a course</h1>
        <p style={styles.text}>
          Browse the <strong>Course List</strong> to find a course, then open its details and click &quot;Enroll in this course&quot;.
        </p>
        <button type="button" className="btn btn-primary" onClick={() => navigate('/courses')}>
          Browse courses
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { padding: '1.5rem' },
  card: { maxWidth: '500px', padding: '1.5rem' },
  title: { marginBottom: '0.75rem', fontSize: '1.25rem' },
  text: { color: 'var(--text-muted)', marginBottom: '1rem' }
};
