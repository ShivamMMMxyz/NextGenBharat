import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTask } from '../../context/TaskContext';
import styles from './Sidebar.module.css';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { tasks } = useTask();

  const isAdmin = user?.role === 'admin';

  // Calculate counts
  const pendingTasks = tasks.filter(t => t.status === 'pending').length;
  const overdueTasks = tasks.filter(t => t.status === 'overdue').length;

  const mainNavItems = [
    {
      to: '/dashboard',
      icon: '📊',
      label: 'Dashboard',
      show: true
    },
    {
      to: '/tasks',
      icon: '✅',
      label: 'Tasks',
      badge: pendingTasks,
      show: true
    },
    {
      to: '/groups',
      icon: '👥',
      label: 'Groups',
      show: true
    },
    {
      to: '/analytics',
      icon: '📈',
      label: 'Analytics',
      show: isAdmin
    }
  ];

  const secondaryNavItems = [
    {
      to: '/profile',
      icon: '👤',
      label: 'Profile',
      show: true
    },
    {
      to: '/settings',
      icon: '⚙️',
      label: 'Settings',
      show: true
    }
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles['sidebar-content']}>
        <nav className={styles['nav-section']}>
          <h3 className={styles['section-title']}>Main Menu</h3>
          {mainNavItems.filter(item => item.show).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${styles['nav-link']} ${isActive ? styles.active : ''}`
              }
            >
              <span className={styles['nav-icon']}>{item.icon}</span>
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className={styles['nav-badge']}>{item.badge}</span>
              )}
            </NavLink>
          ))}
        </nav>

        <nav className={styles['nav-section']}>
          <h3 className={styles['section-title']}>Other</h3>
          {secondaryNavItems.filter(item => item.show).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `${styles['nav-link']} ${isActive ? styles.active : ''}`
              }
            >
              <span className={styles['nav-icon']}>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {overdueTasks > 0 && (
          <div style={{ 
            padding: 'var(--spacing-md)', 
            background: 'var(--color-danger-light)', 
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-danger)'
          }}>
            ⚠️ {overdueTasks} overdue task{overdueTasks !== 1 ? 's' : ''}
          </div>
        )}
      </div>

      <div className={styles['sidebar-footer']}>
        <button className={styles['logout-button']} onClick={logout}>
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
