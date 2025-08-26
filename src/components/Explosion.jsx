import { motion } from 'framer-motion';

const Explosion = ({ position, onComplete }) => {
  return (
    <motion.div
      className="fixed z-30 pointer-events-none"
      style={{
        left: position.x,
        top: position.y,
        transform: 'translate(-50%, -50%)'
      }}
      initial={{ scale: 0, opacity: 1 }}
      animate={{ 
        scale: [0, 1.5, 2],
        opacity: [1, 0.8, 0]
      }}
      transition={{ 
        duration: 0.6,
        ease: "easeOut"
      }}
      onAnimationComplete={onComplete}
    >
      {/* Main explosion burst */}
      <div className="relative">
        {/* Core explosion */}
        <motion.div
          className="w-16 h-16 bg-gradient-radial from-white via-yellow-300 to-orange-500 rounded-full"
          animate={{
            scale: [0, 1.2, 0.8],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 0.4 }}
        />
        
        {/* Outer ring */}
        <motion.div
          className="absolute inset-0 w-20 h-20 -top-2 -left-2 bg-gradient-radial from-transparent via-red-400/60 to-purple-600/40 rounded-full"
          animate={{
            scale: [0, 1.5, 2],
            opacity: [0.8, 0.4, 0]
          }}
          transition={{ duration: 0.6 }}
        />

        {/* Particle bursts */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-300 rounded-full"
            style={{
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)'
            }}
            animate={{
              x: Math.cos(i * Math.PI / 4) * 40,
              y: Math.sin(i * Math.PI / 4) * 40,
              scale: [1, 0.5, 0],
              opacity: [1, 0.7, 0]
            }}
            transition={{
              duration: 0.5,
              delay: 0.1
            }}
          />
        ))}

        {/* Sparks */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={`spark-${i}`}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)'
            }}
            animate={{
              x: (Math.random() - 0.5) * 80,
              y: (Math.random() - 0.5) * 80,
              scale: [1, 0],
              opacity: [1, 0]
            }}
            transition={{
              duration: 0.4 + Math.random() * 0.3,
              delay: Math.random() * 0.2
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Explosion;
