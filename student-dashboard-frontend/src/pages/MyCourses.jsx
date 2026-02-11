import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getMyCourses } from '../services/courseService.js';

export default function MyCourses() {
  const { user } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?._id) return;
    getMyCourses(user._id)
      .then(setEnrollments)
      .catch(() => setEnrollments([]))
      .finally(() => setLoading(false));
  }, [user?._id]);

  if (loading) return <div style={styles.center}>Loading...</div>;

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>My Courses</h1>
      <div style={styles.grid}>
        {enrollments.map((e) => {
          const course = e.courseId || e;
          const id = typeof course === 'object' ? course._id : course;
          const title = typeof course === 'object' ? course.title : 'Course';
          const description = typeof course === 'object' ? course.description : '';
          return (
            <div key={e._id} className="card" style={styles.card}>
              <h3 style={styles.cardTitle}>{title}</h3>
              <p style={styles.desc}>{description || 'No description.'}</p>
              <div style={styles.actions}>
                <Link to={`/courses/${id}/quiz`} className="btn btn-primary" style={styles.btn}>Take Quiz</Link>
                <Link to={`/courses/${id}`} className="btn btn-secondary" style={styles.btn}>Details</Link>
              </div>
            </div>
          );
        })}
      </div>
      {enrollments.length === 0 && (
        <div className="card" style={styles.empty}>
          <p>You haven&apos;t enrolled in any courses yet.</p>
          <Link to="/courses" className="btn btn-primary" style={{ marginTop: '1rem' }}>Browse courses</Link>
        </div>
      )}
    </div>
  );
}

const styles = {
  wrapper: { padding: '1.5rem' },
  title: { marginBottom: '1.5rem', fontSize: '1.5rem' },
  center: { display: 'flex', justifyContent: 'center', padding: '2rem' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' },
  card: { padding: '1.25rem' },
  cardTitle: { marginBottom: '0.5rem', fontSize: '1.1rem' },
  desc: { color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' },
  actions: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap' },
  btn: { flex: 1, minWidth: '100px', textAlign: 'center' },
  empty: { padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }
};
