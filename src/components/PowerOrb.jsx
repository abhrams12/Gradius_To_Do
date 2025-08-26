import { motion } from 'framer-motion';

const PowerOrb = ({ spaceshipPosition, index = 0 }) => {
  // Calculate orbit position around spaceship
  const angle = (index * Math.PI / 2) + (Date.now() * 0.002); // Rotating orbit
  const radius = 30 + (index * 10); // Different orbit distances
  
  const orbPosition = {
    x: spaceshipPosition.x + Math.cos(angle) * radius,
    y: spaceshipPosition.y + Math.sin(angle) * radius
  };

  return (
    <motion.div
      className="fixed z-25 pointer-events-none"
      style={{
        left: orbPosition.x,
        top: orbPosition.y,
        transform: 'translate(-50%, -50%)'
      }}
      animate={{
        rotate: [0, 360],
        scale: [1, 1.2, 1]
      }}
      transition={{
        rotate: { duration: 2, repeat: Infinity, ease: "linear" },
        scale: { duration: 1, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      {/* Main orb */}
      <div className="relative">
        <div className="w-6 h-6 bg-gradient-radial from-yellow-200 via-yellow-400 to-orange-500 rounded-full shadow-lg shadow-yellow-400/50 border border-yellow-300">
          {/* Inner glow */}
          <div className="absolute inset-1 bg-gradient-radial from-white/80 to-transparent rounded-full" />
        </div>
        
        {/* Outer glow effect */}
        <div className="absolute inset-0 w-8 h-8 -top-1 -left-1 bg-gradient-radial from-yellow-400/40 to-transparent rounded-full blur-sm" />
        
        {/* Energy particles */}
        <motion.div
          className="absolute top-0 left-1/2 w-1 h-1 bg-yellow-300 rounded-full"
          animate={{
            y: [-10, -20, -10],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: index * 0.3
          }}
        />
        
        <motion.div
          className="absolute bottom-0 left-1/2 w-1 h-1 bg-yellow-300 rounded-full"
          animate={{
            y: [10, 20, 10],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: index * 0.3 + 0.5
          }}
        />
      </div>
    </motion.div>
  );
};

export default PowerOrb;
