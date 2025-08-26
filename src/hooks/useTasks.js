import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [completedTasks, setCompletedTasks] = useState([]);

  const addTask = useCallback((text, priority = 'normal') => {
    const newTask = {
      id: uuidv4(),
      text,
      priority,
      createdAt: Date.now(),
      position: { x: window.innerWidth, y: Math.random() * (window.innerHeight - 200) + 100 }
    };
    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, []);

  const completeTask = useCallback((taskId) => {
    setTasks(prev => {
      const taskToComplete = prev.find(task => task.id === taskId);
      if (taskToComplete) {
        setCompletedTasks(completed => [...completed, { ...taskToComplete, completedAt: Date.now() }]);
        return prev.filter(task => task.id !== taskId);
      }
      return prev;
    });
  }, []);

  const deleteTask = useCallback((taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  }, []);

  const editTask = useCallback((taskId, newText) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, text: newText } : task
    ));
  }, []);

  const clearAllCompleted = useCallback(() => {
    setCompletedTasks([]);
  }, []);

  return {
    tasks,
    completedTasks,
    addTask,
    completeTask,
    deleteTask,
    editTask,
    clearAllCompleted,
    totalTasks: tasks.length + completedTasks.length,
    pendingCount: tasks.length,
    completedCount: completedTasks.length
  };
};
