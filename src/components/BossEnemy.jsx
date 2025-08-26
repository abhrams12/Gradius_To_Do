import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BossEnemy = ({ onDestroy, onOffScreen, isPlaying }) => {
  const [position, setPosition] = useState({ 
    x: window.innerWidth + 100, 
    y: window.innerHeight / 2 
  });
  const [health, setHealth] = useState(3); // Boss requires 3 hits
  const [isDestroyed, setIsDestroyed] = useState(false);
  const [isHit, setIsHit] = useState(false);

  // Move boss from right to left (slower than regular enemies)
  useEffect(() => {
    if (!isPlaying || isDestroyed) return;

    const interval = setInterval(() => {
      setPosition(prev => {
        const newX = prev.x - 1; // Slower movement
        
        // Check if boss has moved off screen
        if (newX < -200) {
          onOffScreen('boss');
          return prev;
        }
        
        return { ...prev, x: newX };
      });
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [isPlaying, isDestroyed, onOffScreen]);

  const handleClick = () => {
    if (isDestroyed || !isPlaying) return;
    
    setIsHit(true);
    setTimeout(() => setIsHit(false), 200);
    
    const newHealth = health - 1;
    setHealth(newHealth);
    
    if (newHealth <= 0) {
      setIsDestroyed(true);
      onDestroy('boss');
    }
  };

  if (isDestroyed) return null;

  return (
    <motion.div
      className="fixed z-15 cursor-pointer"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)'
      }}
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      animate={{
        rotate: [0, 2, -2, 0],
        y: [0, -10, 10, 0],
        scale: isHit ? 1.2 : 1
      }}
      transition={{
        rotate: { duration: 3, repeat: Infinity },
        y: { duration: 2, repeat: Infinity },
        scale: { duration: 0.2 }
      }}
    >
      {/* Boss enemy ship - much larger */}
      <div className="relative">
        {/* Main body */}
        <div className={`w-32 h-20 bg-gradient-to-l from-red-600 via-purple-600 to-red-800 rounded-l-full relative shadow-2xl ${
          isHit ? 'shadow-white/50' : 'shadow-red-600/50'
        } border-2 border-red-400`}>
          
          {/* Multiple engines */}
          <div className="absolute -right-4 top-2 w-6 h-4 bg-gradient-to-r from-orange-400 via-red-500 to-yellow-300 rounded-r-full animate-pulse" />
          <div className="absolute -right-4 bottom-2 w-6 h-4 bg-gradient-to-r from-orange-400 via-red-500 to-yellow-300 rounded-r-full animate-pulse" />
          
          {/* Large wings */}
          <div className="absolute -top-4 right-4 w-8 h-8 bg-gradient-to-bl from-red-500/80 to-purple-600/40 transform rotate-45" />
          <div className="absolute -bottom-4 right-4 w-8 h-8 bg-gradient-to-tl from-red-500/80 to-purple-600/40 transform -rotate-45" />
          
          {/* Core/cockpit */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-radial from-white via-red-300 to-red-600 rounded-full animate-pulse border-2 border-white/50" />
          
          {/* Armor plating */}
          <div className="absolute top-2 left-4 w-20 h-4 bg-gradient-to-r from-red-700/60 to-transparent rounded" />
          <div className="absolute bottom-2 left-4 w-20 h-4 bg-gradient-to-r from-red-700/60 to-transparent rounded" />
          
          {/* Weapon systems */}
          <div className="absolute top-0 left-8 w-2 h-6 bg-gradient-to-t from-red-400 to-orange-300 rounded-t" />
          <div className="absolute bottom-0 left-8 w-2 h-6 bg-gradient-to-b from-red-400 to-orange-300 rounded-b" />
          <div className="absolute top-0 left-16 w-2 h-6 bg-gradient-to-t from-red-400 to-orange-300 rounded-t" />
          <div className="absolute bottom-0 left-16 w-2 h-6 bg-gradient-to-b from-red-400 to-orange-300 rounded-b" />
        </div>

        {/* Health indicator */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 border border-red-400 rounded px-2 py-1">
          <div className="flex gap-1">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded ${
                  i < health ? 'bg-red-400' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
          <div className="text-xs text-red-400 font-mono text-center mt-1">BOSS</div>
        </div>

        {/* Warning text */}
        <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-red-900/80 text-red-300 text-xs px-3 py-1 rounded font-mono border border-red-400">
          ⚠️ MEGA TASK - REQUIRES CONFIRMATION ⚠️
        </div>

        {/* Enhanced glow effect */}
        <div className="absolute inset-0 bg-gradient-to-l from-red-600 via-purple-600 to-red-800 rounded-l-full blur-lg opacity-60 -z-10 scale-110" />
        
        {/* Pulsing danger aura */}
        <motion.div
          className="absolute inset-0 bg-gradient-radial from-red-500/30 to-transparent rounded-full -z-20"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
    </motion.div>
  );
};

export default BossEnemy;
