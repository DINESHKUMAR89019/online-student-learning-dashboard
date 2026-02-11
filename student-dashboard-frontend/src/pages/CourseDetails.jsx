import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { getCourseById } from '../services/courseService.js';
import { enrollCourse } from '../services/courseService.js';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getCourseById(id)
      .then(setCourse)
      .catch(() => setCourse(null))
      .finally(() => setLoading(false));
  }, [id]);

  const handleEnroll = async () => {
    setError('');
    setEnrolling(true);
    try {
      await enrollCourse(id);
      navigate('/my-courses');
    } catch (err) {
      setError(err.message || 'Enrollment failed');
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <div style={styles.center}>Loading...</div>;
  if (!course) return <div style={styles.center}>Course not found.</div>;

  return (
    <div style={styles.wrapper}>
      <div className="card" style={styles.card}>
        <h1 style={styles.title}>{course.title}</h1>
        <p style={styles.desc}>{course.description || 'No description.'}</p>
        <ul style={styles.meta}>
          <li>Instructor: {course.instructor || '—'}</li>
          <li>Level: {course.level}</li>
          <li>Duration: {course.duration || '—'}</li>
        </ul>
        {error && <p className="error-msg">{error}</p>}
        <div style={styles.actions}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleEnroll}
            disabled={enrolling}
          >
            {enrolling ? 'Enrolling...' : 'Enroll in this course'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/courses')}>
            Back to list
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: { padding: '1.5rem' },
  center: { display: 'flex', justifyContent: 'center', padding: '2rem' },
  card: { maxWidth: '600px', padding: '1.5rem' },
  title: { marginBottom: '0.75rem', fontSize: '1.5rem' },
  desc: { color: 'var(--text-muted)', marginBottom: '1rem' },
  meta: { listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' },
  actions: { display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }
};
