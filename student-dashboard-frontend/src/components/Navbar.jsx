import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, logoutSuccess } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutSuccess();
    navigate('/login');
  };

  return (
    <nav className="navbar" style={styles.nav}>
      <Link to="/" style={styles.logo}>Student Dashboard</Link>
      <div style={styles.right}>
        {user ? (
          <>
            <span style={styles.name}>{user.name}</span>
            <Link to="/profile" style={styles.link}>Profile</Link>
            <button type="button" className="btn btn-secondary" onClick={handleLogout} style={styles.btn}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0.75rem 1.5rem',
    background: 'var(--surface)',
    borderBottom: '1px solid var(--border)'
  },
  logo: { color: 'var(--text)', fontWeight: 700, fontSize: '1.1rem' },
  right: { display: 'flex', alignItems: 'center', gap: '1rem' },
  name: { color: 'var(--text-muted)', fontSize: '0.9rem' },
  link: { color: 'var(--text-muted)', fontSize: '0.9rem' },
  btn: { padding: '0.4rem 0.8rem', fontSize: '0.875rem' }
};
