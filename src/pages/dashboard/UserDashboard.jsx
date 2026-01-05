import { useAuth } from '../../context/AuthContext';
import { useTask } from '../../context/TaskContext';
import StatCard from '../../components/cards/StatCard';
import Avatar from '../../components/common/Avatar';
import styles from './AdminDashboard.module.css';

const UserDashboard = () => {
  const { user } = useAuth();
  const { tasks } = useTask();

  // Filter user's tasks
  const myTasks = tasks.filter(t => t.assignedTo?.id === user?.id);
  const completedTasks = myTasks.filter(t => t.status === 'completed');
  const pendingTasks = myTasks.filter(t => t.status === 'pending' || t.status === 'in-progress');
  const aiRecommended = myTasks.find(t => t.aiRecommended && t.status !== 'completed');

  const completionRate = myTasks.length > 0 
    ? ((completedTasks.length / myTasks.length) * 100).toFixed(1) 
    : 0;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'var(--color-danger)';
      case 'medium': return 'var(--color-warning)';
      case 'low': return 'var(--color-success)';
      default: return 'var(--color-text-tertiary)';
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      'pending': { label: 'Pending', class: 'badge-warning' },
      'in-progress': { label: 'In Progress', class: 'badge-info' },
      'completed': { label: 'Completed', class: 'badge-success' },
      'overdue': { label: 'Overdue', class: 'badge-danger' },
      'submitted': { label: 'Submitted', class: 'badge-primary' }
    };
    return badges[status] || badges.pending;
  };

  const daysUntilDeadline = (deadline) => {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles['dashboard-header']}>
        <h1 className={styles['dashboard-title']}>
          Welcome back, {user?.name}! 👋
        </h1>
        <p className={styles['dashboard-subtitle']}>
          Let's make today productive
        </p>
      </div>

      {/* Statistics Cards */}
      <div className={styles['stats-grid']}>
        <StatCard
          icon="📋"
          value={myTasks.length}
          label="Assigned Tasks"
          color="primary"
        />
        <StatCard
          icon="✅"
          value={completedTasks.length}
          label="Completed"
          trend="up"
          trendValue={`${completionRate}%`}
          color="success"
        />
        <StatCard
          icon="🔥"
          value={user?.productivityStreak || 0}
          label="Day Streak"
          trend="up"
          trendValue="+2 days"
          color="warning"
        />
        <StatCard
          icon="⭐"
          value={user?.rating || 0}
          label="Your Rating"
          color="info"
        />
      </div>

      {/* AI Recommended Task */}
      {aiRecommended && (
        <div style={{ 
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          marginBottom: 'var(--spacing-2xl)',
          color: 'white'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 'var(--spacing-sm)',
            marginBottom: 'var(--spacing-md)'
          }}>
            <span style={{ fontSize: 'var(--font-size-2xl)' }}>🤖</span>
            <h3 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 'var(--font-weight-semibold)' }}>
              AI Recommendation: Do This First
            </h3>
          </div>
          
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(10px)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--spacing-md)'
          }}>
            <h4 style={{ 
              fontSize: 'var(--font-size-lg)', 
              marginBottom: 'var(--spacing-sm)',
              fontWeight: 'var(--font-weight-semibold)'
            }}>
              {aiRecommended.title}
            </h4>
            <p style={{ 
              fontSize: 'var(--font-size-sm)', 
              marginBottom: 'var(--spacing-md)',
              opacity: 0.9
            }}>
              {aiRecommended.description}
            </p>
            <div style={{ 
              display: 'flex', 
              gap: 'var(--spacing-md)',
              fontSize: 'var(--font-size-sm)'
            }}>
              <span>⏰ Due: {aiRecommended.deadline}</span>
              <span>📌 Priority: {aiRecommended.priority}</span>
            </div>
          </div>
        </div>
      )}

      {/* Tasks Section */}
      <div style={{ 
        background: 'var(--color-bg-secondary)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--spacing-lg)',
        border: '1px solid var(--color-border)',
        marginBottom: 'var(--spacing-2xl)'
      }}>
        <h3 className={styles['chart-title']} style={{ marginBottom: 'var(--spacing-lg)' }}>
          My Tasks ({pendingTasks.length} pending)
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          {pendingTasks.length === 0 ? (
            <div style={{ 
              textAlign: 'center', 
              padding: 'var(--spacing-2xl)',
              color: 'var(--color-text-tertiary)'
            }}>
              <p style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--spacing-md)' }}>
                🎉
              </p>
              <p>All caught up! No pending tasks.</p>
            </div>
          ) : (
            pendingTasks.map((task) => {
              const daysLeft = daysUntilDeadline(task.deadline);
              const statusBadge = getStatusBadge(task.status);
              
              return (
                <div 
                  key={task.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-md)',
                    padding: 'var(--spacing-md)',
                    background: 'var(--color-bg-primary)',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: `4px solid ${getPriorityColor(task.priority)}`,
                    transition: 'all var(--transition-fast)',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateX(4px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateX(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 'var(--spacing-sm)',
                      marginBottom: 'var(--spacing-xs)'
                    }}>
                      <h4 style={{ 
                        fontSize: 'var(--font-size-base)',
                        fontWeight: 'var(--font-weight-semibold)',
                        color: 'var(--color-text-primary)'
                      }}>
                        {task.title}
                      </h4>
                      {task.aiRecommended && <span>⭐</span>}
                    </div>
                    
                    <p style={{ 
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--color-text-secondary)',
                      marginBottom: 'var(--spacing-sm)'
                    }}>
                      {task.description}
                    </p>
                    
                    <div style={{ 
                      display: 'flex', 
                      gap: 'var(--spacing-md)',
                      fontSize: 'var(--font-size-xs)',
                      color: 'var(--color-text-tertiary)'
                    }}>
                      <span>📅 {task.deadline}</span>
                      <span>👥 {task.assignedGroup?.name}</span>
                      <span style={{ color: daysLeft <= 2 ? 'var(--color-danger)' : 'inherit' }}>
                        ⏰ {daysLeft} days left
                      </span>
                    </div>
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    flexDirection: 'column',
                    alignItems: 'flex-end',
                    gap: 'var(--spacing-sm)'
                  }}>
                    <span className={`badge ${statusBadge.class}`}>
                      {statusBadge.label}
                    </span>
                    <span style={{
                      fontSize: 'var(--font-size-xs)',
                      textTransform: 'uppercase',
                      fontWeight: 'var(--font-weight-semibold)',
                      color: getPriorityColor(task.priority)
                    }}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Performance Summary */}
      <div style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'var(--spacing-lg)'
      }}>
        <div style={{ 
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          border: '1px solid var(--color-border)'
        }}>
          <h3 className={styles['chart-title']} style={{ marginBottom: 'var(--spacing-lg)' }}>
            Productivity Streak
          </h3>
          <div style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
            <div style={{ 
              fontSize: '4rem',
              marginBottom: 'var(--spacing-md)'
            }}>
              🔥
            </div>
            <div style={{ 
              fontSize: 'var(--font-size-4xl)',
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--color-primary)',
              marginBottom: 'var(--spacing-xs)'
            }}>
              {user?.productivityStreak || 0} Days
            </div>
            <p style={{ 
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-secondary)'
            }}>
              Keep up the great work!
            </p>
          </div>
        </div>

        <div style={{ 
          background: 'var(--color-bg-secondary)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-lg)',
          border: '1px solid var(--color-border)'
        }}>
          <h3 className={styles['chart-title']} style={{ marginBottom: 'var(--spacing-lg)' }}>
            Recent Achievements
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 'var(--spacing-md)',
              padding: 'var(--spacing-sm)',
              background: 'var(--color-success-light)',
              borderRadius: 'var(--radius-md)'
            }}>
              <span style={{ fontSize: 'var(--font-size-2xl)' }}>🏆</span>
              <div>
                <div style={{ 
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)',
                  color: 'var(--color-success)'
                }}>
                  Task Master
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                  Completed 10 tasks in a row
                </div>
              </div>
            </div>
            
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 'var(--spacing-md)',
              padding: 'var(--spacing-sm)',
              background: 'var(--color-warning-light)',
              borderRadius: 'var(--radius-md)'
            }}>
              <span style={{ fontSize: 'var(--font-size-2xl)' }}>⚡</span>
              <div>
                <div style={{ 
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)',
                  color: 'var(--color-warning)'
                }}>
                  Speed Demon
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                  Completed task 2 days early
                </div>
              </div>
            </div>

            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: 'var(--spacing-md)',
              padding: 'var(--spacing-sm)',
              background: 'var(--color-info-light)',
              borderRadius: 'var(--radius-md)'
            }}>
              <span style={{ fontSize: 'var(--font-size-2xl)' }}>⭐</span>
              <div>
                <div style={{ 
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-semibold)',
                  color: 'var(--color-info)'
                }}>
                  Quality Champion
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>
                  Received 5.0 rating
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
