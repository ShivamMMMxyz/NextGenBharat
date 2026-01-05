import { createContext, useContext, useState } from 'react';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

// Mock users data
const mockUsers = [
  {
    id: '1',
    name: 'Admin User',
    email: 'admin@nextgen.com',
    role: 'admin',
    avatar: null,
    skills: ['Leadership', 'Management', 'Strategy'],
    rating: 5.0,
    completedTasks: 120,
    productivityStreak: 30,
    availability: 'available',
    joinedDate: '2025-01-01'
  },
  {
    id: '2',
    name: 'Alice Johnson',
    email: 'alice@nextgen.com',
    role: 'user',
    avatar: null,
    skills: ['UI/UX Design', 'Figma', 'React'],
    rating: 4.8,
    completedTasks: 85,
    productivityStreak: 12,
    availability: 'available',
    joinedDate: '2025-03-15'
  },
  {
    id: '3',
    name: 'Bob Smith',
    email: 'bob@nextgen.com',
    role: 'user',
    avatar: null,
    skills: ['Node.js', 'Python', 'MongoDB'],
    rating: 4.6,
    completedTasks: 92,
    productivityStreak: 8,
    availability: 'busy',
    joinedDate: '2025-02-20'
  },
  {
    id: '4',
    name: 'Carol White',
    email: 'carol@nextgen.com',
    role: 'user',
    avatar: null,
    skills: ['Testing', 'Automation', 'Selenium'],
    rating: 4.7,
    completedTasks: 78,
    productivityStreak: 15,
    availability: 'available',
    joinedDate: '2025-04-10'
  },
  {
    id: '5',
    name: 'David Brown',
    email: 'david@nextgen.com',
    role: 'user',
    avatar: null,
    skills: ['DevOps', 'AWS', 'Docker'],
    rating: 4.5,
    completedTasks: 67,
    productivityStreak: 5,
    availability: 'away',
    joinedDate: '2025-05-01'
  }
];

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState(mockUsers);

  const getUserById = (userId) => {
    return users.find(user => user.id === userId);
  };

  const getUsersByRole = (role) => {
    return users.filter(user => user.role === role);
  };

  const updateUserAvailability = (userId, availability) => {
    setUsers(users.map(user =>
      user.id === userId ? { ...user, availability } : user
    ));
  };

  const value = {
    users,
    getUserById,
    getUsersByRole,
    updateUserAvailability
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};
