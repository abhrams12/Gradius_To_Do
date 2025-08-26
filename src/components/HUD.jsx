import { motion } from 'framer-motion';

const HUD = ({ 
  score, 
  streak, 
  pendingCount, 
  completedCount, 
  totalTasks, 
  soundEnabled, 
  onToggleSound, 
  gameState,
  onPause 
}) => {
  const healthPercentage = totalTasks > 0 ? (completedCount / totalTasks) * 100 : 0;
  const enemyPercentage = totalTasks > 0 ? (pendingCount / totalTasks) * 100 : 0;

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {/* Top-left: Score and Stats */}
      <div className="absolute top-4 left-4 pointer-events-auto">
        <div className="bg-black/80 border-2 border-cyan-400 rounded-lg p-4 font-mono text-cyan-400 shadow-lg shadow-cyan-400/20">
          <div className="text-xl font-bold mb-2">SCORE: {score.toLocaleString()}</div>
          <div className="text-sm space-y-1">
            <div>STREAK: {streak}</div>
            <div>ENEMIES: {pendingCount}</div>
            <div>DESTROYED: {completedCount}</div>
          </div>
          
          {/* Streak indicator */}
          {streak > 0 && (
            <motion.div
              className="mt-2 text-yellow-400 text-xs"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              {streak >= 3 ? '⚡ POWER-UP ACTIVE!' : `COMBO x${streak}`}
            </motion.div>
          )}
        </div>
      </div>

      {/* Top-right: Health/Shield Bar */}
      <div className="absolute top-4 right-4 pointer-events-auto">
        <div className="bg-black/80 border-2 border-cyan-400 rounded-lg p-4 w-64">
          <div className="font-mono text-cyan-400 text-sm mb-2">SHIELD STATUS</div>
          
          {/* Health bar container */}
          <div className="relative h-6 bg-gray-800 border border-cyan-400/50 rounded">
            {/* Completed tasks (shields) */}
            <motion.div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-green-400 to-cyan-400 rounded"
              style={{ width: `${healthPercentage}%` }}
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            
            {/* Pending tasks (enemy threat) */}
            <motion.div
              className="absolute right-0 top-0 h-full bg-gradient-to-l from-red-500 to-orange-500 rounded"
              style={{ width: `${enemyPercentage}%` }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
            
            {/* Health bar text */}
            <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
              {completedCount}/{totalTasks}
            </div>
          </div>
          
          <div className="flex justify-between text-xs font-mono text-cyan-400 mt-1">
            <span>SHIELDS</span>
            <span>THREATS</span>
          </div>
        </div>
      </div>

      {/* Control buttons */}
      <div className="absolute top-4 right-4 mt-20 pointer-events-auto">
        <div className="flex flex-col gap-2">
          {/* Sound toggle */}
          <motion.button
            className={`w-12 h-12 rounded border-2 font-mono text-sm ${
              soundEnabled 
                ? 'bg-cyan-400/20 border-cyan-400 text-cyan-400' 
                : 'bg-red-400/20 border-red-400 text-red-400'
            }`}
            onClick={onToggleSound}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {soundEnabled ? '🔊' : '🔇'}
          </motion.button>
          
          {/* Pause button */}
          <motion.button
            className="w-12 h-12 rounded border-2 border-yellow-400 bg-yellow-400/20 text-yellow-400 font-mono text-sm"
            onClick={onPause}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {gameState === 'paused' ? '▶' : '⏸'}
          </motion.button>
        </div>
      </div>

      {/* Game state overlays */}
      {gameState === 'paused' && (
        <motion.div
          className="absolute inset-0 bg-black/70 flex items-center justify-center pointer-events-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-center">
            <div className="text-6xl font-mono text-cyan-400 mb-4">PAUSED</div>
            <div className="text-xl font-mono text-white">Click pause to resume</div>
          </div>
        </motion.div>
      )}

      {gameState === 'cleared' && (
        <motion.div
          className="absolute inset-0 bg-black/80 flex items-center justify-center pointer-events-none"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.5 }}
        >
          <div className="text-center">
            <motion.div
              className="text-8xl font-mono text-yellow-400 mb-4"
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              STAGE CLEARED!
            </motion.div>
            <div className="text-2xl font-mono text-cyan-400">
              All tasks completed! +{score} points
            </div>
          </div>
        </motion.div>
      )}

      {gameState === 'boss' && (
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            className="text-4xl font-mono text-red-400 text-center"
            animate={{
              scale: [1, 1.1, 1],
              textShadow: ['0 0 10px #ff0000', '0 0 20px #ff0000', '0 0 10px #ff0000']
            }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            ⚠️ BOSS ENEMY DETECTED ⚠️
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default HUD;
