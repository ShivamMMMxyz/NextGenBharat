import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Avatar from '../common/Avatar';
import styles from './Header.module.css';

const Header = () => {
  const { user } = useAuth();

  return (
    <header className={styles.header}>
      <div className={styles['header-left']}>
        <Link to="/" className={styles.logo}>
          <div className={styles['logo-icon']}>N</div>
          <span>NextGen Bharat</span>
        </Link>

        <div className={styles['search-bar']}>
          <span className={styles['search-icon']}>🔍</span>
          <input
            type="text"
            placeholder="Search tasks, groups, members..."
            className={styles['search-input']}
          />
        </div>
      </div>

      <div className={styles['header-right']}>
        <button className={styles['icon-button']} title="Notifications">
          <span>🔔</span>
          <span className={styles['notification-badge']}></span>
        </button>

        <button className={styles['icon-button']} title="Help">
          <span>❓</span>
        </button>

        <Link to="/profile" className={styles['user-menu']}>
          <div className={styles['user-info']}>
            <span className={styles['user-name']}>{user?.name}</span>
            <span className={styles['user-role']}>{user?.role}</span>
          </div>
          <Avatar name={user?.name} src={user?.avatar} size="md" status="available" />
        </Link>
      </div>
    </header>
  );
};

export default Header;
