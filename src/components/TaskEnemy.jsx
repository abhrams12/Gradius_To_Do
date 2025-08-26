import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TaskEnemy = ({ task, onDestroy, onOffScreen, isPlaying }) => {
  const [position, setPosition] = useState(task.position);
  const [isDestroyed, setIsDestroyed] = useState(false);

  // Move enemy from right to left
  useEffect(() => {
    if (!isPlaying || isDestroyed) return;

    const interval = setInterval(() => {
      setPosition(prev => {
        const newX = prev.x - 2; // Scroll speed
        
        // Check if enemy has moved off screen
        if (newX < -100) {
          onOffScreen(task.id);
          return prev;
        }
        
        return { ...prev, x: newX };
      });
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [isPlaying, isDestroyed, task.id, onOffScreen]);

  const handleClick = () => {
    if (isDestroyed || !isPlaying) return;
    setIsDestroyed(true);
    onDestroy(task.id);
  };

  const getPriorityColor = () => {
    switch (task.priority) {
      case 'high': return 'from-red-500 to-orange-500';
      case 'normal': return 'from-blue-500 to-cyan-500';
      case 'low': return 'from-green-500 to-emerald-500';
      default: return 'from-blue-500 to-cyan-500';
    }
  };

  const getEnemySize = () => {
    switch (task.priority) {
      case 'high': return 'w-16 h-12';
      case 'normal': return 'w-12 h-8';
      case 'low': return 'w-8 h-6';
      default: return 'w-12 h-8';
    }
  };

  if (isDestroyed) return null;

  return (
    <motion.div
      className="fixed z-10 cursor-pointer"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)'
      }}
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      animate={{
        rotate: [0, 5, -5, 0],
        y: [0, -3, 3, 0]
      }}
      transition={{
        rotate: { duration: 2, repeat: Infinity },
        y: { duration: 1.5, repeat: Infinity }
      }}
    >
      {/* Enemy ship */}
      <div className={`relative ${getEnemySize()}`}>
        {/* Main body */}
        <div className={`w-full h-full bg-gradient-to-l ${getPriorityColor()} rounded-l-full relative shadow-lg shadow-current/50 border border-current/30`}>
          {/* Engine glow */}
          <div className="absolute -right-2 top-1/2 transform -translate-y-1/2 w-3 h-4 bg-gradient-to-r from-orange-400 via-red-500 to-yellow-300 rounded-r-full animate-pulse" />
          
          {/* Wings */}
          <div className="absolute -top-1 right-1 w-2 h-2 bg-gradient-to-bl from-current/80 to-current/40 transform rotate-45" />
          <div className="absolute -bottom-1 right-1 w-2 h-2 bg-gradient-to-tl from-current/80 to-current/40 transform -rotate-45" />
          
          {/* Cockpit/core */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white/80 rounded-full animate-pulse" />
        </div>

        {/* Task text tooltip */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
          {task.text}
        </div>

        {/* Neon glow effect */}
        <div className={`absolute inset-0 bg-gradient-to-l ${getPriorityColor()} rounded-l-full blur-sm opacity-50 -z-10`} />
      </div>
    </motion.div>
  );
};

export default TaskEnemy;
