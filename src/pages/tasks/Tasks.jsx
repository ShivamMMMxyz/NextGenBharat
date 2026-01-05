import { useState } from 'react';
import { useTask } from '../../context/TaskContext';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Avatar from '../../components/common/Avatar';
import Modal from '../../components/common/Modal';
import Input, { TextArea, Select } from '../../components/common/Input';
import { useUser } from '../../context/UserContext';
import { useGroup } from '../../context/GroupContext';
import styles from './Tasks.module.css';

const Tasks = () => {
  const { user } = useAuth();
  const { tasks, addTask } = useTask();
  const { users } = useUser();
  const { groups } = useGroup();
  const [filter, setFilter] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    deadline: '',
    assignedTo: '',
    assignedGroup: ''
  });

  const isAdmin = user?.role === 'admin';

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'my-tasks' && !isAdmin) return task.assignedTo?.id === user?.id;
    return task.status === filter;
  });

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

  const handleCreateTask = (e) => {
    e.preventDefault();
    
    const assignedUser = users.find(u => u.id === newTask.assignedTo);
    const assignedGrp = groups.find(g => g.id === newTask.assignedGroup);
    
    addTask({
      ...newTask,
      assignedTo: assignedUser ? { id: assignedUser.id, name: assignedUser.name } : null,
      assignedGroup: assignedGrp ? { id: assignedGrp.id, name: assignedGrp.name } : null,
      createdBy: { id: user.id, name: user.name }
    });

    setShowCreateModal(false);
    setNewTask({
      title: '',
      description: '',
      priority: 'medium',
      deadline: '',
      assignedTo: '',
      assignedGroup: ''
    });
  };

  return (
    <div className={styles['tasks-page']}>
      <div className={styles['page-header']}>
        <h1 className={styles['page-title']}>Tasks</h1>
        {isAdmin && (
          <Button onClick={() => setShowCreateModal(true)}>
            + Create Task
          </Button>
        )}
      </div>

      {/* Filters */}
      <div className={styles['filters-bar']}>
        <button
          className={`${styles['filter-button']} ${filter === 'all' ? styles.active : ''}`}
          onClick={() => setFilter('all')}
        >
          All Tasks ({tasks.length})
        </button>
        {!isAdmin && (
          <button
            className={`${styles['filter-button']} ${filter === 'my-tasks' ? styles.active : ''}`}
            onClick={() => setFilter('my-tasks')}
          >
            My Tasks ({tasks.filter(t => t.assignedTo?.id === user?.id).length})
          </button>
        )}
        <button
          className={`${styles['filter-button']} ${filter === 'pending' ? styles.active : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button
          className={`${styles['filter-button']} ${filter === 'in-progress' ? styles.active : ''}`}
          onClick={() => setFilter('in-progress')}
        >
          In Progress
        </button>
        <button
          className={`${styles['filter-button']} ${filter === 'completed' ? styles.active : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
        <button
          className={`${styles['filter-button']} ${filter === 'overdue' ? styles.active : ''}`}
          onClick={() => setFilter('overdue')}
        >
          Overdue
        </button>
      </div>

      {/* Tasks Grid */}
      {filteredTasks.length === 0 ? (
        <div className={styles['empty-state']}>
          <div className={styles['empty-icon']}>📋</div>
          <h3>No tasks found</h3>
          <p>
            {filter === 'all' 
              ? 'Create your first task to get started' 
              : `No ${filter} tasks at the moment`}
          </p>
        </div>
      ) : (
        <div className={styles['tasks-grid']}>
          {filteredTasks.map((task) => {
            const statusBadge = getStatusBadge(task.status);
            
            return (
              <div key={task.id} className={styles['task-card']}>
                <div className={styles['task-card-header']}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
                      <h3 className={styles['task-title']}>{task.title}</h3>
                      {task.aiRecommended && <span>⭐</span>}
                    </div>
                    <span className={`badge ${statusBadge.class}`}>
                      {statusBadge.label}
                    </span>
                  </div>
                  <div
                    style={{
                      width: '8px',
                      height: '40px',
                      background: getPriorityColor(task.priority),
                      borderRadius: 'var(--radius-full)'
                    }}
                  ></div>
                </div>

                <p className={styles['task-description']}>{task.description}</p>

                <div className={styles['task-meta']}>
                  <div className={styles['task-meta-row']}>
                    <span>📅</span>
                    <span>Deadline: {task.deadline}</span>
                  </div>
                  <div className={styles['task-meta-row']}>
                    <span>📌</span>
                    <span style={{ 
                      textTransform: 'uppercase',
                      fontWeight: 'var(--font-weight-semibold)',
                      color: getPriorityColor(task.priority)
                    }}>
                      {task.priority} Priority
                    </span>
                  </div>
                  {task.assignedGroup && (
                    <div className={styles['task-meta-row']}>
                      <span>👥</span>
                      <span>{task.assignedGroup.name}</span>
                    </div>
                  )}
                </div>

                <div className={styles['task-footer']}>
                  <div className={styles['task-assigned']}>
                    {task.assignedTo && (
                      <>
                        <Avatar name={task.assignedTo.name} size="sm" />
                        <span>{task.assignedTo.name}</span>
                      </>
                    )}
                  </div>
                  {task.rating && (
                    <div style={{ 
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--color-warning)',
                      fontWeight: 'var(--font-weight-semibold)'
                    }}>
                      ⭐ {task.rating}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Task Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Task"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateTask}>
              Create Task
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateTask}>
          <Input
            label="Task Title"
            name="title"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            placeholder="Enter task title"
            required
          />

          <TextArea
            label="Description"
            name="description"
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            placeholder="Describe the task"
            required
          />

          <Select
            label="Priority"
            name="priority"
            value={newTask.priority}
            onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
            options={[
              { value: 'low', label: 'Low' },
              { value: 'medium', label: 'Medium' },
              { value: 'high', label: 'High' }
            ]}
            required
          />

          <Input
            type="date"
            label="Deadline"
            name="deadline"
            value={newTask.deadline}
            onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
            required
          />

          <Select
            label="Assign To"
            name="assignedTo"
            value={newTask.assignedTo}
            onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
            options={users.filter(u => u.role === 'user').map(u => ({
              value: u.id,
              label: u.name
            }))}
            placeholder="Select team member"
          />

          <Select
            label="Assign to Group"
            name="assignedGroup"
            value={newTask.assignedGroup}
            onChange={(e) => setNewTask({ ...newTask, assignedGroup: e.target.value })}
            options={groups.map(g => ({
              value: g.id,
              label: g.name
            }))}
            placeholder="Select group"
          />
        </form>
      </Modal>
    </div>
  );
};

export default Tasks;
