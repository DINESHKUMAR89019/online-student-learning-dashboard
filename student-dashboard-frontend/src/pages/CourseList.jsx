import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchCourses } from '../services/courseService.js';

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses()
      .then(setCourses)
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={styles.center}>Loading courses...</div>;

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>Course List</h1>
      <div style={styles.grid}>
        {courses.map((course) => (
          <div key={course._id} className="card" style={styles.card}>
            <h3 style={styles.cardTitle}>{course.title}</h3>
            <p style={styles.desc}>{course.description || 'No description.'}</p>
            <p style={styles.meta}>Instructor: {course.instructor || '—'} · {course.level} · {course.duration || '—'}</p>
            <Link to={`/courses/${course._id}`} className="btn btn-primary" style={styles.btn}>View & Enroll</Link>
          </div>
        ))}
      </div>
      {courses.length === 0 && (
        <p style={styles.empty}>No courses available.</p>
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
  desc: { color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' },
  meta: { fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' },
  btn: { width: '100%' },
  empty: { color: 'var(--text-muted)' }
};
