import { createContext, useContext, useState } from 'react';

const TaskContext = createContext();

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within TaskProvider');
  }
  return context;
};

// Mock task data
const mockTasks = [
  {
    id: '1',
    title: 'Design Homepage UI',
    description: 'Create modern, responsive homepage design',
    priority: 'high',
    status: 'in-progress',
    deadline: '2026-01-10',
    assignedTo: { id: '2', name: 'Alice Johnson' },
    assignedGroup: { id: '1', name: 'Core Team' },
    createdBy: { id: '1', name: 'Admin' },
    createdAt: '2026-01-02',
    completedAt: null,
    rating: null,
    submissionLink: null,
    submissionNotes: null,
    aiRecommended: true
  },
  {
    id: '2',
    title: 'API Integration - User Module',
    description: 'Integrate user authentication APIs',
    priority: 'high',
    status: 'pending',
    deadline: '2026-01-08',
    assignedTo: { id: '3', name: 'Bob Smith' },
    assignedGroup: { id: '2', name: 'Backend Team' },
    createdBy: { id: '1', name: 'Admin' },
    createdAt: '2026-01-03',
    completedAt: null,
    rating: null,
    submissionLink: null,
    submissionNotes: null,
    aiRecommended: false
  },
  {
    id: '3',
    title: 'Write Unit Tests',
    description: 'Add unit tests for auth module',
    priority: 'medium',
    status: 'pending',
    deadline: '2026-01-12',
    assignedTo: { id: '4', name: 'Carol White' },
    assignedGroup: { id: '3', name: 'QA Team' },
    createdBy: { id: '1', name: 'Admin' },
    createdAt: '2026-01-04',
    completedAt: null,
    rating: null,
    submissionLink: null,
    submissionNotes: null,
    aiRecommended: false
  },
  {
    id: '4',
    title: 'Database Optimization',
    description: 'Optimize query performance',
    priority: 'low',
    status: 'completed',
    deadline: '2026-01-05',
    assignedTo: { id: '3', name: 'Bob Smith' },
    assignedGroup: { id: '2', name: 'Backend Team' },
    createdBy: { id: '1', name: 'Admin' },
    createdAt: '2026-01-01',
    completedAt: '2026-01-04',
    rating: 4.5,
    submissionLink: 'https://github.com/example/pr/123',
    submissionNotes: 'Improved query performance by 40%',
    aiRecommended: false
  },
  {
    id: '5',
    title: 'Code Review - Payment Module',
    description: 'Review payment integration code',
    priority: 'high',
    status: 'overdue',
    deadline: '2026-01-03',
    assignedTo: { id: '5', name: 'David Brown' },
    assignedGroup: { id: '1', name: 'Core Team' },
    createdBy: { id: '1', name: 'Admin' },
    createdAt: '2025-12-28',
    completedAt: null,
    rating: null,
    submissionLink: null,
    submissionNotes: null,
    aiRecommended: false
  }
];

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState(mockTasks);
  const [selectedTask, setSelectedTask] = useState(null);

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
      completedAt: null,
      rating: null,
      submissionLink: null,
      submissionNotes: null,
      aiRecommended: false
    };
    setTasks([newTask, ...tasks]);
    return newTask;
  };

  const updateTask = (taskId, updates) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const submitTask = (taskId, submissionData) => {
    updateTask(taskId, {
      status: 'submitted',
      submissionLink: submissionData.link,
      submissionNotes: submissionData.notes,
      completedAt: new Date().toISOString().split('T')[0]
    });
  };

  const reviewTask = (taskId, rating, feedback) => {
    updateTask(taskId, {
      status: 'completed',
      rating: rating,
      feedback: feedback
    });
  };

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const getTasksByGroup = (groupId) => {
    return tasks.filter(task => task.assignedGroup?.id === groupId);
  };

  const getTasksByUser = (userId) => {
    return tasks.filter(task => task.assignedTo?.id === userId);
  };

  const value = {
    tasks,
    selectedTask,
    setSelectedTask,
    addTask,
    updateTask,
    deleteTask,
    submitTask,
    reviewTask,
    getTasksByStatus,
    getTasksByGroup,
    getTasksByUser
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
