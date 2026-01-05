import { createContext, useContext, useState } from 'react';

const GroupContext = createContext();

export const useGroup = () => {
  const context = useContext(GroupContext);
  if (!context) {
    throw new Error('useGroup must be used within GroupProvider');
  }
  return context;
};

// Mock groups data
const mockGroups = [
  {
    id: '0',
    name: 'General Group',
    description: 'Default group for all members',
    type: 'core',
    visibility: 'public',
    members: ['1', '2', '3', '4', '5'],
    createdBy: { id: '1', name: 'Admin' },
    createdAt: '2025-01-01',
    isDeletable: false,
    taskCount: 15,
    avatar: null
  },
  {
    id: '1',
    name: 'Core Team',
    description: 'Main development team',
    type: 'core',
    visibility: 'private',
    members: ['1', '2', '5'],
    createdBy: { id: '1', name: 'Admin' },
    createdAt: '2025-01-01',
    isDeletable: true,
    taskCount: 8,
    avatar: null
  },
  {
    id: '2',
    name: 'Backend Team',
    description: 'Server-side development',
    type: 'core',
    visibility: 'private',
    members: ['3', '5'],
    createdBy: { id: '1', name: 'Admin' },
    createdAt: '2025-01-15',
    isDeletable: true,
    taskCount: 12,
    avatar: null
  },
  {
    id: '3',
    name: 'QA Team',
    description: 'Quality assurance and testing',
    type: 'support',
    visibility: 'private',
    members: ['4'],
    createdBy: { id: '1', name: 'Admin' },
    createdAt: '2025-02-01',
    isDeletable: true,
    taskCount: 6,
    avatar: null
  },
  {
    id: '4',
    name: 'Q1 Sprint Planning',
    description: 'Temporary group for Q1 planning',
    type: 'temporary',
    visibility: 'private',
    members: ['1', '2', '3'],
    createdBy: { id: '1', name: 'Admin' },
    createdAt: '2025-12-15',
    isDeletable: true,
    taskCount: 4,
    avatar: null
  },
  {
    id: '5',
    name: 'Design Community',
    description: 'Public design discussions',
    type: 'support',
    visibility: 'public',
    members: ['2', '4'],
    createdBy: { id: '2', name: 'Alice Johnson' },
    createdAt: '2025-03-10',
    isDeletable: true,
    taskCount: 3,
    avatar: null
  }
];

export const GroupProvider = ({ children }) => {
  const [groups, setGroups] = useState(mockGroups);
  const [selectedGroup, setSelectedGroup] = useState(null);

  const addGroup = (groupData) => {
    const newGroup = {
      id: Date.now().toString(),
      ...groupData,
      createdAt: new Date().toISOString().split('T')[0],
      taskCount: 0,
      avatar: null,
      isDeletable: true
    };
    setGroups([...groups, newGroup]);
    return newGroup;
  };

  const updateGroup = (groupId, updates) => {
    setGroups(groups.map(group =>
      group.id === groupId ? { ...group, ...updates } : group
    ));
  };

  const deleteGroup = (groupId) => {
    const group = groups.find(g => g.id === groupId);
    if (group && !group.isDeletable) {
      return { success: false, error: 'Cannot delete General Group' };
    }
    setGroups(groups.filter(group => group.id !== groupId));
    return { success: true };
  };

  const addMemberToGroup = (groupId, userId) => {
    const group = groups.find(g => g.id === groupId);
    if (group && !group.members.includes(userId)) {
      updateGroup(groupId, {
        members: [...group.members, userId]
      });
    }
  };

  const removeMemberFromGroup = (groupId, userId) => {
    const group = groups.find(g => g.id === groupId);
    if (group) {
      updateGroup(groupId, {
        members: group.members.filter(id => id !== userId)
      });
    }
  };

  const getGroupById = (groupId) => {
    return groups.find(group => group.id === groupId);
  };

  const getGroupsByType = (type) => {
    return groups.filter(group => group.type === type);
  };

  const getUserGroups = (userId) => {
    return groups.filter(group => group.members.includes(userId));
  };

  const value = {
    groups,
    selectedGroup,
    setSelectedGroup,
    addGroup,
    updateGroup,
    deleteGroup,
    addMemberToGroup,
    removeMemberFromGroup,
    getGroupById,
    getGroupsByType,
    getUserGroups
  };

  return <GroupContext.Provider value={value}>{children}</GroupContext.Provider>;
};
