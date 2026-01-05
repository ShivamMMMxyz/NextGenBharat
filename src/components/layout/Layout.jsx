import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import styles from './Layout.module.css';

const Layout = () => {
  return (
    <div className={styles.layout}>
      <Header />
      <div className={styles['layout-body']}>
        <Sidebar />
        <main className={styles['main-content']}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
