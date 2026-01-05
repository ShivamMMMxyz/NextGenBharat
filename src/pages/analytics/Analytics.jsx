import { useTask } from '../../context/TaskContext';
import { useUser } from '../../context/UserContext';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import DoughnutChart from '../../components/charts/DoughnutChart';
import styles from '../dashboard/AdminDashboard.module.css';

const Analytics = () => {
  const { tasks } = useTask();
  const { users } = useUser();

  const completedTasks = tasks.filter(t => t.status === 'completed');
  const onTimeRate = ((completedTasks.length / tasks.length) * 100).toFixed(1);

  // Performance trend
  const performanceData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Performance Score',
        data: [75, 82, 88, 92],
        borderColor: 'rgb(79, 70, 229)',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  // Team member performance
  const teamData = {
    labels: users.filter(u => u.role === 'user').map(u => u.name.split(' ')[0]),
    datasets: [
      {
        label: 'Completion Rate (%)',
        data: users.filter(u => u.role === 'user').map(u => Math.floor(Math.random() * 30) + 70),
        backgroundColor: 'rgba(79, 70, 229, 0.8)'
      }
    ]
  };

  // Quality distribution
  const qualityData = {
    labels: ['Excellent (5.0)', 'Good (4.0-4.9)', 'Average (3.0-3.9)', 'Below Average'],
    datasets: [
      {
        data: [35, 45, 15, 5],
        backgroundColor: [
          'rgb(16, 185, 129)',
          'rgb(59, 130, 246)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)'
        ]
      }
    ]
  };

  return (
    <div className={styles.dashboard}>
      <div className={styles['dashboard-header']}>
        <h1 className={styles['dashboard-title']}>Analytics & Performance</h1>
        <p className={styles['dashboard-subtitle']}>
          Insights into team productivity and quality metrics
        </p>
      </div>

      <div style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 'var(--spacing-lg)',
        marginBottom: 'var(--spacing-2xl)'
      }}>
        <div style={{ 
          background: 'var(--color-bg-secondary)',
          padding: 'var(--spacing-lg)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          textAlign: 'center'
        }}>
          <div style={{ 
            fontSize: 'var(--font-size-3xl)',
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-success)',
            marginBottom: 'var(--spacing-xs)'
          }}>
            {onTimeRate}%
          </div>
          <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            On-time Delivery
          </div>
        </div>

        <div style={{ 
          background: 'var(--color-bg-secondary)',
          padding: 'var(--spacing-lg)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          textAlign: 'center'
        }}>
          <div style={{ 
            fontSize: 'var(--font-size-3xl)',
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-primary)',
            marginBottom: 'var(--spacing-xs)'
          }}>
            4.6
          </div>
          <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Avg Quality Score
          </div>
        </div>

        <div style={{ 
          background: 'var(--color-bg-secondary)',
          padding: 'var(--spacing-lg)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          textAlign: 'center'
        }}>
          <div style={{ 
            fontSize: 'var(--font-size-3xl)',
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-accent)',
            marginBottom: 'var(--spacing-xs)'
          }}>
            12
          </div>
          <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Avg Days to Complete
          </div>
        </div>

        <div style={{ 
          background: 'var(--color-bg-secondary)',
          padding: 'var(--spacing-lg)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          textAlign: 'center'
        }}>
          <div style={{ 
            fontSize: 'var(--font-size-3xl)',
            fontWeight: 'var(--font-weight-bold)',
            color: 'var(--color-warning)',
            marginBottom: 'var(--spacing-xs)'
          }}>
            92%
          </div>
          <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            Team Productivity
          </div>
        </div>
      </div>

      <div className={styles['charts-section']}>
        <div className={styles['chart-card']}>
          <div className={styles['chart-header']}>
            <h3 className={styles['chart-title']}>Performance Trend</h3>
          </div>
          <LineChart data={performanceData} />
        </div>

        <div className={styles['chart-card']}>
          <div className={styles['chart-header']}>
            <h3 className={styles['chart-title']}>Quality Distribution</h3>
          </div>
          <DoughnutChart data={qualityData} />
        </div>
      </div>

      <div className={styles['chart-card']} style={{ marginBottom: 'var(--spacing-2xl)' }}>
        <div className={styles['chart-header']}>
          <h3 className={styles['chart-title']}>Team Member Performance</h3>
        </div>
        <BarChart data={teamData} />
      </div>

      <div style={{ 
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'var(--spacing-lg)'
      }}>
        <div style={{ 
          background: 'var(--color-bg-secondary)',
          padding: 'var(--spacing-lg)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)'
        }}>
          <h3 className={styles['chart-title']} style={{ marginBottom: 'var(--spacing-lg)' }}>
            Strengths
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
            <div style={{ 
              padding: 'var(--spacing-md)',
              background: 'var(--color-success-light)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-success)'
            }}>
              ✅ High completion rate
            </div>
            <div style={{ 
              padding: 'var(--spacing-md)',
              background: 'var(--color-success-light)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-success)'
            }}>
              ✅ Consistent quality delivery
            </div>
            <div style={{ 
              padding: 'var(--spacing-md)',
              background: 'var(--color-success-light)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-success)'
            }}>
              ✅ Strong team collaboration
            </div>
          </div>
        </div>

        <div style={{ 
          background: 'var(--color-bg-secondary)',
          padding: 'var(--spacing-lg)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)'
        }}>
          <h3 className={styles['chart-title']} style={{ marginBottom: 'var(--spacing-lg)' }}>
            Areas for Improvement
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
            <div style={{ 
              padding: 'var(--spacing-md)',
              background: 'var(--color-warning-light)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-warning)'
            }}>
              ⚠️ Some deadline misses
            </div>
            <div style={{ 
              padding: 'var(--spacing-md)',
              background: 'var(--color-warning-light)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--color-warning)'
            }}>
              ⚠️ Task distribution balance
            </div>
          </div>
        </div>

        <div style={{ 
          background: 'linear-gradient(135deg, var(--color-danger), #DC2626)',
          padding: 'var(--spacing-lg)',
          borderRadius: 'var(--radius-lg)',
          color: 'white'
        }}>
          <h3 style={{ 
            fontSize: 'var(--font-size-lg)',
            fontWeight: 'var(--font-weight-semibold)',
            marginBottom: 'var(--spacing-lg)'
          }}>
            Burnout Alert
          </h3>
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.15)',
            padding: 'var(--spacing-md)',
            borderRadius: 'var(--radius-md)',
            fontSize: 'var(--font-size-sm)'
          }}>
            No burnout indicators detected. Team workload is balanced. ✅
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
