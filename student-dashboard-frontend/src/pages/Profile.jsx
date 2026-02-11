import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { fetchProgress } from '../services/progressService.js';

function getPerformanceLevel(percentage) {
  if (percentage >= 80) return 'Excellent';
  if (percentage >= 60) return 'Good';
  if (percentage >= 40) return 'Average';
  return 'Needs Improvement';
}

export default function Profile() {
  const { user } = useAuth();
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?._id) return;
    fetchProgress(user._id)
      .then(setProgress)
      .catch(() => setProgress([]))
      .finally(() => setLoading(false));
  }, [user?._id]);

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>Profile</h1>
      <div className="card" style={styles.card}>
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role || 'STUDENT'}</p>
      </div>
      <h2 style={styles.subtitle}>Progress Reports</h2>
      {loading ? (
        <p style={styles.muted}>Loading...</p>
      ) : progress.length === 0 ? (
        <p style={styles.muted}>No progress data yet. Enroll and complete quizzes to see reports.</p>
      ) : (
        <div style={styles.tableWrap}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Course</th>
                <th>Lessons</th>
                <th>Progress %</th>
                <th>Quiz Score</th>
                <th>Level</th>
              </tr>
            </thead>
            <tbody>
              {progress.map((p) => (
                <tr key={p._id}>
                  <td>{p.courseId?.title || p.courseId || '—'}</td>
                  <td>{p.completedLessons} / {p.totalLessons}</td>
                  <td>{p.progressPercentage}%</td>
                  <td>{p.quizScore ?? '—'}</td>
                  <td>{getPerformanceLevel(p.progressPercentage || 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: { padding: '1.5rem' },
  title: { marginBottom: '1rem', fontSize: '1.5rem' },
  card: { marginBottom: '1.5rem', padding: '1.25rem' },
  subtitle: { marginBottom: '0.75rem', fontSize: '1.1rem' },
  muted: { color: 'var(--text-muted)' },
  tableWrap: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: { textAlign: 'left', padding: '0.5rem 0.75rem', borderBottom: '2px solid var(--border)' },
  td: { padding: '0.5rem 0.75rem', borderBottom: '1px solid var(--border)' }
};
