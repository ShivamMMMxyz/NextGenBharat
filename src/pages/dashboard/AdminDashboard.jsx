import { useAuth } from '../../context/AuthContext';
import { useTask } from '../../context/TaskContext';
import { useGroup } from '../../context/GroupContext';
import StatCard from '../../components/cards/StatCard';
import LineChart from '../../components/charts/LineChart';
import DoughnutChart from '../../components/charts/DoughnutChart';
import BarChart from '../../components/charts/BarChart';
import Avatar from '../../components/common/Avatar';
import styles from './AdminDashboard.module.css';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { tasks } = useTask();
  const { groups } = useGroup();

  // Calculate statistics
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const overdueTasks = tasks.filter(t => t.status === 'overdue').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const completionRate = totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0;

  // Task completion trend data
  const trendData = {
    labels: ['Dec 25', 'Dec 28', 'Jan 1', 'Jan 3', 'Jan 5', 'Jan 7', 'Jan 10'],
    datasets: [
      {
        label: 'Completed Tasks',
        data: [8, 12, 15, 18, 22, 25, 28],
        borderColor: 'rgb(79, 70, 229)',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Created Tasks',
        data: [10, 15, 18, 20, 25, 28, 30],
        borderColor: 'rgb(6, 182, 212)',
        backgroundColor: 'rgba(6, 182, 212, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  // Task status distribution
  const statusData = {
    labels: ['Completed', 'In Progress', 'Pending', 'Overdue'],
    datasets: [
      {
        data: [
          completedTasks,
          inProgressTasks,
          tasks.filter(t => t.status === 'pending').length,
          overdueTasks
        ],
        backgroundColor: [
          'rgb(16, 185, 129)',
          'rgb(59, 130, 246)',
          'rgb(245, 158, 11)',
          'rgb(239, 68, 68)'
        ],
        borderWidth: 0
      }
    ]
  };

  // Group performance data
  const groupData = {
    labels: groups.slice(0, 5).map(g => g.name),
    datasets: [
      {
        label: 'Tasks Completed',
        data: [12, 19, 8, 15, 10],
        backgroundColor: 'rgba(79, 70, 229, 0.8)'
      },
      {
        label: 'Tasks Pending',
        data: [5, 3, 7, 4, 6],
        backgroundColor: 'rgba(245, 158, 11, 0.8)'
      }
    ]
  };

  // Recent activities
  const recentActivities = [
    {
      user: 'Alice Johnson',
      action: 'completed task "Design Homepage UI"',
      time: '5 minutes ago'
    },
    {
      user: 'Bob Smith',
      action: 'submitted task "API Integration"',
      time: '23 minutes ago'
    },
    {
      user: 'Carol White',
      action: 'joined group "QA Team"',
      time: '1 hour ago'
    },
    {
      user: 'David Brown',
      action: 'commented on "Payment Module Review"',
      time: '2 hours ago'
    },
    {
      user: 'Admin',
      action: 'created new task "Code Review"',
      time: '3 hours ago'
    }
  ];

  return (
    <div className={styles.dashboard}>
      <div className={styles['dashboard-header']}>
        <h1 className={styles['dashboard-title']}>
          Welcome back, {user?.name}! 👋
        </h1>
        <p className={styles['dashboard-subtitle']}>
          Here's what's happening with your team today
        </p>
      </div>

      {/* Statistics Cards */}
      <div className={styles['stats-grid']}>
        <StatCard
          icon="📋"
          value={totalTasks}
          label="Total Tasks"
          trend="up"
          trendValue="+12%"
          color="primary"
          footer="From last month"
        />
        <StatCard
          icon="✅"
          value={`${completionRate}%`}
          label="Completion Rate"
          trend="up"
          trendValue="+5.2%"
          color="success"
          footer="Above target"
        />
        <StatCard
          icon="⚠️"
          value={overdueTasks}
          label="Overdue Tasks"
          trend={overdueTasks > 0 ? "down" : "up"}
          trendValue={overdueTasks > 0 ? "-2" : "0"}
          color="danger"
          footer="Needs attention"
        />
        <StatCard
          icon="👥"
          value={groups.length}
          label="Active Groups"
          color="info"
          footer={`${groups.reduce((sum, g) => sum + g.members.length, 0)} total members`}
        />
      </div>

      {/* Charts Section */}
      <div className={styles['charts-section']}>
        <div className={styles['chart-card']}>
          <div className={styles['chart-header']}>
            <h3 className={styles['chart-title']}>Task Completion Trend</h3>
          </div>
          <LineChart data={trendData} />
        </div>

        <div className={styles['chart-card']}>
          <div className={styles['chart-header']}>
            <h3 className={styles['chart-title']}>Task Status Distribution</h3>
          </div>
          <DoughnutChart data={statusData} />
        </div>
      </div>

      <div className={styles['charts-section']}>
        <div className={styles['chart-card']}>
          <div className={styles['chart-header']}>
            <h3 className={styles['chart-title']}>Group Performance</h3>
          </div>
          <BarChart data={groupData} />
        </div>

        <div className={styles['chart-card']}>
          <div className={styles['chart-header']}>
            <h3 className={styles['chart-title']}>Performance Metrics</h3>
          </div>
          <div style={{ padding: 'var(--spacing-md)' }}>
            <div style={{ marginBottom: 'var(--spacing-lg)' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                marginBottom: 'var(--spacing-xs)',
                fontSize: 'var(--font-size-sm)'
              }}>
                <span>On-time Delivery</span>
                <span style={{ fontWeight: 'var(--font-weight-semibold)' }}>87%</span>
              </div>
              <div style={{ 
                height: '8px', 
                background: 'var(--color-bg-tertiary)', 
                borderRadius: 'var(--radius-full)',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  width: '87%', 
                  height: '100%', 
                  background: 'var(--color-success)',
                  transition: 'width 0.5s ease'
                }}></div>
              </div>
            </div>

            <div style={{ marginBottom: 'var(--spacing-lg)' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                marginBottom: 'var(--spacing-xs)',
                fontSize: 'var(--font-size-sm)'
              }}>
                <span>Team Productivity</span>
                <span style={{ fontWeight: 'var(--font-weight-semibold)' }}>92%</span>
              </div>
              <div style={{ 
                height: '8px', 
                background: 'var(--color-bg-tertiary)', 
                borderRadius: 'var(--radius-full)',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  width: '92%', 
                  height: '100%', 
                  background: 'var(--color-primary)',
                  transition: 'width 0.5s ease'
                }}></div>
              </div>
            </div>

            <div>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                marginBottom: 'var(--spacing-xs)',
                fontSize: 'var(--font-size-sm)'
              }}>
                <span>Quality Score</span>
                <span style={{ fontWeight: 'var(--font-weight-semibold)' }}>4.6/5.0</span>
              </div>
              <div style={{ 
                height: '8px', 
                background: 'var(--color-bg-tertiary)', 
                borderRadius: 'var(--radius-full)',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  width: '92%', 
                  height: '100%', 
                  background: 'var(--color-accent)',
                  transition: 'width 0.5s ease'
                }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity and AI Insights */}
      <div className={styles['activity-section']}>
        <div className={styles['activity-feed']}>
          <h3 className={styles['chart-title']} style={{ marginBottom: 'var(--spacing-lg)' }}>
            Recent Activity
          </h3>
          {recentActivities.map((activity, index) => (
            <div key={index} className={styles['activity-item']}>
              <div className={styles['activity-avatar']}>
                <Avatar name={activity.user} size="md" />
              </div>
              <div className={styles['activity-content']}>
                <div className={styles['activity-text']}>
                  <strong>{activity.user}</strong> {activity.action}
                </div>
                <div className={styles['activity-time']}>{activity.time}</div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles['ai-insights']}>
          <div className={styles['insights-header']}>
            <span className={styles['insights-icon']}>🤖</span>
            <h3 className={styles['insights-title']}>AI Insights</h3>
          </div>
          
          <div className={styles['insight-item']}>
            <strong>🎯 Team Performance:</strong> Your team is performing 15% above average this week. Great work!
          </div>
          
          <div className={styles['insight-item']}>
            <strong>⏰ Deadline Alert:</strong> 3 high-priority tasks are approaching their deadlines in the next 48 hours.
          </div>
          
          <div className={styles['insight-item']}>
            <strong>📊 Efficiency Tip:</strong> Consider reassigning tasks from overloaded team members to maintain quality.
          </div>
          
          <div className={styles['insight-item']}>
            <strong>🌟 Recognition:</strong> Alice Johnson has the highest completion rate this month at 95%.
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
