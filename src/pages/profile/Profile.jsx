import { useAuth } from '../../context/AuthContext';
import { useTask } from '../../context/TaskContext';
import Avatar from '../../components/common/Avatar';
import StatCard from '../../components/cards/StatCard';
import Button from '../../components/common/Button';
import styles from '../dashboard/AdminDashboard.module.css';

const Profile = () => {
  const { user } = useAuth();
  const { tasks } = useTask();

  const myTasks = tasks.filter(t => t.assignedTo?.id === user?.id);
  const completedTasks = myTasks.filter(t => t.status === 'completed');
  const avgRating = completedTasks.reduce((sum, t) => sum + (t.rating || 0), 0) / (completedTasks.filter(t => t.rating).length || 1);

  return (
    <div className={styles.dashboard}>
      <div className={styles['dashboard-header']}>
        <h1 className={styles['dashboard-title']}>Profile</h1>
      </div>

      <div style={{ 
        background: 'var(--color-bg-secondary)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--spacing-2xl)',
        border: '1px solid var(--color-border)',
        marginBottom: 'var(--spacing-2xl)'
      }}>
        <div style={{ display: 'flex', gap: 'var(--spacing-xl)', alignItems: 'flex-start' }}>
          <Avatar name={user?.name} size="xl" status="available" />
          
          <div style={{ flex: 1 }}>
            <h2 style={{ 
              fontSize: 'var(--font-size-2xl)',
              fontWeight: 'var(--font-weight-bold)',
              marginBottom: 'var(--spacing-xs)'
            }}>
              {user?.name}
            </h2>
            <p style={{ 
              fontSize: 'var(--font-size-base)',
              color: 'var(--color-text-secondary)',
              marginBottom: 'var(--spacing-md)'
            }}>
              {user?.email}
            </p>
            <span className="badge badge-primary">
              {user?.role === 'admin' ? 'Administrator' : 'Team Member'}
            </span>
          </div>

          <Button variant="secondary">Edit Profile</Button>
        </div>
      </div>

      <div className={styles['stats-grid']}>
        <StatCard
          icon="✅"
          value={completedTasks.length}
          label="Tasks Completed"
          color="success"
        />
        <StatCard
          icon="⭐"
          value={avgRating.toFixed(1)}
          label="Average Rating"
          color="warning"
        />
        <StatCard
          icon="🔥"
          value={user?.productivityStreak || 0}
          label="Day Streak"
          color="danger"
        />
        <StatCard
          icon="📊"
          value={myTasks.length}
          label="Total Assigned"
          color="info"
        />
      </div>

      <div style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
        gap: 'var(--spacing-lg)'
      }}>
        <div style={{ 
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          border: '1px solid var(--color-border)'
        }}>
          <h3 className={styles['chart-title']} style={{ marginBottom: 'var(--spacing-lg)' }}>
            Skills
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-sm)' }}>
            {user?.skills?.map((skill, index) => (
              <span key={index} className="badge badge-info">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div style={{ 
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          border: '1px solid var(--color-border)'
        }}>
          <h3 className={styles['chart-title']} style={{ marginBottom: 'var(--spacing-lg)' }}>
            Availability
          </h3>
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--spacing-md)',
            padding: 'var(--spacing-md)',
            background: 'var(--color-success-light)',
            borderRadius: 'var(--radius-md)'
          }}>
            <span style={{ fontSize: 'var(--font-size-2xl)' }}>✅</span>
            <span style={{ 
              fontSize: 'var(--font-size-base)',
              fontWeight: 'var(--font-weight-semibold)',
              color: 'var(--color-success)'
            }}>
              Available
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
