import { useState } from 'react';
import { useGroup } from '../../context/GroupContext';
import { useTask } from '../../context/TaskContext';
import { useUser } from '../../context/UserContext';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Avatar from '../../components/common/Avatar';
import Modal from '../../components/common/Modal';
import Input, { TextArea, Select } from '../../components/common/Input';
import styles from './Groups.module.css';

const Groups = () => {
  const { user } = useAuth();
  const { groups, addGroup, selectedGroup, setSelectedGroup } = useGroup();
  const { tasks, getTasksByGroup } = useTask();
  const { users } = useUser();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newGroup, setNewGroup] = useState({
    name: '',
    description: '',
    type: 'core',
    visibility: 'private',
    members: []
  });

  const isAdmin = user?.role === 'admin';
  const currentGroup = groups.find(g => g.id === selectedGroup) || groups[0];
  const groupTasks = currentGroup ? getTasksByGroup(currentGroup.id) : [];
  const groupMembers = currentGroup ? users.filter(u => currentGroup.members.includes(u.id)) : [];

  const getTypeColor = (type) => {
    switch (type) {
      case 'core': return 'var(--color-primary)';
      case 'support': return 'var(--color-accent)';
      case 'temporary': return 'var(--color-warning)';
      default: return 'var(--color-text-tertiary)';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'core': return '⭐';
      case 'support': return '🔧';
      case 'temporary': return '⏰';
      default: return '📁';
    }
  };

  const handleCreateGroup = (e) => {
    e.preventDefault();
    addGroup({
      ...newGroup,
      createdBy: { id: user.id, name: user.name }
    });
    setShowCreateModal(false);
    setNewGroup({
      name: '',
      description: '',
      type: 'core',
      visibility: 'private',
      members: []
    });
  };

  return (
    <div className={styles['groups-page']}>
      {/* Groups Sidebar */}
      <div className={styles['groups-sidebar']}>
        <div className={styles['sidebar-header']}>
          <h2 className={styles['sidebar-title']}>Groups</h2>
          {isAdmin && (
            <Button size="sm" onClick={() => setShowCreateModal(true)}>
              + New Group
            </Button>
          )}
        </div>

        <div className={styles['groups-list']}>
          {groups.map((group) => (
            <div
              key={group.id}
              className={`${styles['group-item']} ${currentGroup?.id === group.id ? styles.active : ''}`}
              onClick={() => setSelectedGroup(group.id)}
            >
              <div 
                className={styles['group-avatar']}
                style={{ background: getTypeColor(group.type) }}
              >
                {getTypeIcon(group.type)}
              </div>
              <div className={styles['group-info']}>
                <div className={styles['group-name']}>
                  {group.name}
                  {!group.isDeletable && <span style={{ marginLeft: 'var(--spacing-xs)' }}>🔒</span>}
                </div>
                <div className={styles['group-meta']}>
                  <span>{group.members.length} members</span>
                  <span>•</span>
                  <span>{group.taskCount} tasks</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Group Content */}
      <div className={styles['group-content']}>
        {currentGroup ? (
          <>
            <div className={styles['content-header']}>
              <div>
                <h2 className={styles['content-title']}>
                  {currentGroup.name}
                  {!currentGroup.isDeletable && (
                    <span style={{ 
                      fontSize: 'var(--font-size-base)', 
                      marginLeft: 'var(--spacing-sm)',
                      color: 'var(--color-warning)'
                    }}>
                      (Default)
                    </span>
                  )}
                </h2>
                <div className={styles['content-subtitle']}>
                  <span className={`badge badge-${currentGroup.type === 'core' ? 'primary' : 'info'}`}>
                    {currentGroup.type}
                  </span>
                  <span>
                    {currentGroup.visibility === 'public' ? '🌐 Public' : '🔒 Private'}
                  </span>
                  <span>
                    {currentGroup.members.length} members
                  </span>
                </div>
              </div>
              {isAdmin && currentGroup.isDeletable && (
                <Button variant="danger" size="sm">
                  Delete Group
                </Button>
              )}
            </div>

            <div className={styles['content-body']}>
              {/* Description */}
              <div className={styles.section}>
                <h3 className={styles['section-title']}>
                  📝 Description
                </h3>
                <p style={{ 
                  fontSize: 'var(--font-size-sm)',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 'var(--line-height-relaxed)'
                }}>
                  {currentGroup.description}
                </p>
              </div>

              {/* Members */}
              <div className={styles.section}>
                <h3 className={styles['section-title']}>
                  👥 Members ({groupMembers.length})
                </h3>
                <div className={styles['members-grid']}>
                  {groupMembers.map((member) => (
                    <div key={member.id} className={styles['member-card']}>
                      <Avatar 
                        name={member.name} 
                        size="md" 
                        status={member.availability}
                      />
                      <div className={styles['member-info']}>
                        <div className={styles['member-name']}>{member.name}</div>
                        <div className={styles['member-role']}>
                          {member.role === 'admin' ? 'Administrator' : 'Team Member'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tasks */}
              <div className={styles.section}>
                <h3 className={styles['section-title']}>
                  ✅ Group Tasks ({groupTasks.length})
                </h3>
                {groupTasks.length === 0 ? (
                  <div className={styles['empty-state']}>
                    <div className={styles['empty-icon']}>📋</div>
                    <p>No tasks assigned to this group yet</p>
                  </div>
                ) : (
                  <div className={styles['tasks-list']}>
                    {groupTasks.map((task) => (
                      <div key={task.id} className={styles['task-item']}>
                        <div>
                          <div style={{ 
                            fontSize: 'var(--font-size-sm)',
                            fontWeight: 'var(--font-weight-medium)',
                            color: 'var(--color-text-primary)',
                            marginBottom: 'var(--spacing-xs)'
                          }}>
                            {task.title}
                          </div>
                          <div style={{ 
                            fontSize: 'var(--font-size-xs)',
                            color: 'var(--color-text-tertiary)',
                            display: 'flex',
                            gap: 'var(--spacing-md)'
                          }}>
                            <span>📅 {task.deadline}</span>
                            {task.assignedTo && <span>👤 {task.assignedTo.name}</span>}
                          </div>
                        </div>
                        <span className={`badge badge-${
                          task.status === 'completed' ? 'success' :
                          task.status === 'in-progress' ? 'info' :
                          task.status === 'overdue' ? 'danger' : 'warning'
                        }`}>
                          {task.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className={styles['empty-state']}>
            <div className={styles['empty-icon']}>👥</div>
            <h3>No groups yet</h3>
            <p>Create your first group to get started</p>
          </div>
        )}
      </div>

      {/* Create Group Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Group"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setShowCreateModal(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateGroup}>
              Create Group
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateGroup}>
          <Input
            label="Group Name"
            name="name"
            value={newGroup.name}
            onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
            placeholder="Enter group name"
            required
          />

          <TextArea
            label="Description"
            name="description"
            value={newGroup.description}
            onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
            placeholder="Describe the group purpose"
            required
          />

          <Select
            label="Group Type"
            name="type"
            value={newGroup.type}
            onChange={(e) => setNewGroup({ ...newGroup, type: e.target.value })}
            options={[
              { value: 'core', label: 'Core Team' },
              { value: 'support', label: 'Support Team' },
              { value: 'temporary', label: 'Temporary/Project' }
            ]}
            required
          />

          <Select
            label="Visibility"
            name="visibility"
            value={newGroup.visibility}
            onChange={(e) => setNewGroup({ ...newGroup, visibility: e.target.value })}
            options={[
              { value: 'private', label: 'Private' },
              { value: 'public', label: 'Public' }
            ]}
            required
          />
        </form>
      </Modal>
    </div>
  );
};

export default Groups;
