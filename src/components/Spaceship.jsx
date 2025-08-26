import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Spaceship = ({ onFire, powerUpActive, isPlaying }) => {
  const [position, setPosition] = useState({ x: 50, y: window.innerHeight / 2 });
  const [firing, setFiring] = useState(false);
  const [keysPressed, setKeysPressed] = useState({});

  // Handle spaceship movement with arrow keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isPlaying) return;
      setKeysPressed(prev => ({ ...prev, [e.key]: true }));
      
      // Fire with spacebar
      if (e.key === ' ') {
        e.preventDefault();
        setFiring(true);
        onFire();
        setTimeout(() => setFiring(false), 100);
      }
    };

    const handleKeyUp = (e) => {
      setKeysPressed(prev => ({ ...prev, [e.key]: false }));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isPlaying, onFire]);

  // Update position based on pressed keys
  useEffect(() => {
    if (!isPlaying) return;

    const moveSpeed = 5;
    const interval = setInterval(() => {
      setPosition(prev => {
        let newY = prev.y;
        let newX = prev.x;

        if (keysPressed['ArrowUp']) {
          newY = Math.max(50, prev.y - moveSpeed);
        }
        if (keysPressed['ArrowDown']) {
          newY = Math.min(window.innerHeight - 100, prev.y + moveSpeed);
        }
        if (keysPressed['ArrowLeft']) {
          newX = Math.max(30, prev.x - moveSpeed);
        }
        if (keysPressed['ArrowRight']) {
          newX = Math.min(200, prev.x + moveSpeed);
        }

        return { x: newX, y: newY };
      });
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [keysPressed, isPlaying]);

  // Handle spaceship movement with mouse/touch (keep as backup)
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isPlaying) return;
      setPosition(prev => ({
        x: prev.x, // Keep current X position
        y: Math.max(50, Math.min(window.innerHeight - 100, e.clientY))
      }));
    };

    const handleTouchMove = (e) => {
      if (!isPlaying) return;
      e.preventDefault();
      const touch = e.touches[0];
      setPosition(prev => ({
        x: prev.x,
        y: Math.max(50, Math.min(window.innerHeight - 100, touch.clientY))
      }));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isPlaying]);

  // Auto-fire continuously when playing
  useEffect(() => {
    if (isPlaying) {
      const fireRate = powerUpActive ? 200 : 400; // Faster when power-up is active
      const interval = setInterval(() => {
        setFiring(true);
        onFire();
        setTimeout(() => setFiring(false), 100);
      }, fireRate);
      return () => clearInterval(interval);
    }
  }, [powerUpActive, isPlaying, onFire]);

  const handleClick = () => {
    if (!isPlaying) return;
    setFiring(true);
    onFire();
    setTimeout(() => setFiring(false), 100);
  };

  return (
    <motion.div
      className="fixed z-20 cursor-pointer"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)'
      }}
      animate={{
        scale: firing ? 1.1 : 1,
        x: firing ? 5 : 0
      }}
      transition={{ duration: 0.1 }}
      onClick={handleClick}
    >
      {/* Spaceship body */}
      <div className={`relative ${powerUpActive ? 'animate-pulse' : ''}`}>
        {/* Main ship */}
        <div className="w-12 h-8 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-r-full relative shadow-lg shadow-cyan-400/50">
          {/* Cockpit */}
          <div className="absolute top-1 left-2 w-6 h-6 bg-gradient-to-br from-white/80 to-cyan-200/60 rounded-full border border-cyan-300" />
          
          {/* Engine glow */}
          <div className="absolute -left-2 top-1/2 transform -translate-y-1/2 w-4 h-6 bg-gradient-to-l from-orange-400 via-red-500 to-yellow-300 rounded-l-full animate-pulse" />
          
          {/* Wings */}
          <div className="absolute -top-2 left-1 w-3 h-3 bg-gradient-to-br from-cyan-300 to-blue-400 transform rotate-45" />
          <div className="absolute -bottom-2 left-1 w-3 h-3 bg-gradient-to-tr from-cyan-300 to-blue-400 transform -rotate-45" />
        </div>

        {/* Power-up orbs */}
        {powerUpActive && (
          <>
            <motion.div
              className="absolute -top-4 -left-2 w-3 h-3 bg-yellow-400 rounded-full shadow-lg shadow-yellow-400/50"
              animate={{
                y: [0, -5, 0],
                rotate: [0, 360]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div
              className="absolute -bottom-4 -left-2 w-3 h-3 bg-yellow-400 rounded-full shadow-lg shadow-yellow-400/50"
              animate={{
                y: [0, 5, 0],
                rotate: [0, -360]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </>
        )}

        {/* Laser beam when firing */}
        {firing && (
          <motion.div
            className="absolute left-12 top-1/2 transform -translate-y-1/2 h-1 bg-gradient-to-r from-cyan-400 to-transparent"
            initial={{ width: 0 }}
            animate={{ width: '200px' }}
            exit={{ width: 0 }}
            transition={{ duration: 0.1 }}
          />
        )}
      </div>
    </motion.div>
  );
};

export default Spaceship;
