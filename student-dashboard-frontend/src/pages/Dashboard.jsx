import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { fetchProgress } from '../services/progressService.js';
import ProgressChart from '../charts/ProgressChart.jsx';
import ScoreChart from '../charts/ScoreChart.jsx';

function getPerformanceLevel(percentage) {
  if (percentage >= 80) return { label: 'Excellent', color: 'var(--success)' };
  if (percentage >= 60) return { label: 'Good', color: '#3b82f6' };
  if (percentage >= 40) return { label: 'Average', color: 'var(--warning)' };
  return { label: 'Needs Improvement', color: 'var(--danger)' };
}

export default function Dashboard() {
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

  if (loading) return <div style={styles.center}>Loading dashboard...</div>;

  const hasData = progress.length > 0;
  const avgProgress = hasData
    ? Math.round(progress.reduce((a, p) => a + (p.progressPercentage || 0), 0) / progress.length)
    : 0;
  const perf = getPerformanceLevel(avgProgress);

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>Welcome, {user?.name}</h1>
      <div style={styles.grid}>
        <div className="card" style={styles.card}>
          <h3 style={styles.cardTitle}>Overall Progress</h3>
          <p style={{ ...styles.bigNum, color: perf.color }}>{avgProgress}%</p>
          <p style={styles.perf}>{perf.label}</p>
        </div>
        <div className="card" style={styles.card}>
          <h3 style={styles.cardTitle}>Enrolled Courses</h3>
          <p style={styles.bigNum}>{progress.length}</p>
          <Link to="/my-courses" style={styles.link}>View My Courses</Link>
        </div>
      </div>
      {hasData && (
        <>
          <div className="card" style={styles.chartCard}>
            <h3 style={styles.cardTitle}>Progress by Course</h3>
            <ProgressChart data={progress} />
          </div>
          <div className="card" style={styles.chartCard}>
            <h3 style={styles.cardTitle}>Quiz Scores</h3>
            <ScoreChart data={progress} />
          </div>
        </>
      )}
      {!hasData && (
        <div className="card" style={styles.empty}>
          <p style={styles.emptyText}>No progress yet. Enroll in a course to get started.</p>
          <Link to="/courses" className="btn btn-primary">Browse Courses</Link>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: { padding: '1.5rem' },
  title: { marginBottom: '1.5rem', fontSize: '1.5rem' },
  center: { display: 'flex', justifyContent: 'center', padding: '2rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' },
  card: { padding: '1.5rem' },
  cardTitle: { fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '0.5rem' },
  bigNum: { fontSize: '1.75rem', fontWeight: 700 },
  perf: { marginTop: '0.25rem', color: 'var(--text-muted)', fontSize: '0.9rem' },
  link: { display: 'inline-block', marginTop: '0.5rem', fontSize: '0.9rem' },
  chartCard: { marginBottom: '1.5rem', padding: '1.5rem' },
  empty: { textAlign: 'center', padding: '2rem' },
  emptyText: { marginBottom: '1rem', color: 'var(--text-muted)' }
};
