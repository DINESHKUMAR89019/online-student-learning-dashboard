import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/courses', label: 'Course List' },
  { to: '/my-courses', label: 'My Courses' },
  { to: '/profile', label: 'Profile' }
];

export default function Sidebar() {
  return (
    <aside style={styles.aside}>
      <ul style={styles.ul}>
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.active : {}) })}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}

const styles = {
  aside: {
    width: '220px',
    minHeight: 'calc(100vh - 56px)',
    background: 'var(--surface)',
    borderRight: '1px solid var(--border)',
    padding: '1rem 0'
  },
  ul: { listStyle: 'none' },
  link: {
    display: 'block',
    padding: '0.6rem 1.25rem',
    color: 'var(--text-muted)',
    fontSize: '0.95rem'
  },
  active: { color: 'var(--accent)', fontWeight: 600, background: 'rgba(99, 102, 241, 0.1)' }
};
