
import { useState, useEffect, useCallback } from 'react';
import { useTasks } from './hooks/useTasks';
import { useScore } from './hooks/useScore';
import { useGameState } from './hooks/useGameState';
import Starfield from './components/Starfield';
import Spaceship from './components/Spaceship';
import TaskEnemy from './components/TaskEnemy';
import Explosion from './components/Explosion';
import HUD from './components/HUD';
import PowerOrb from './components/PowerOrb';
import BossEnemy from './components/BossEnemy';
import SoundManager from './components/SoundManager';

function App() {
  const {
    tasks,
    addTask,
    completeTask,
    clearAllCompleted,
    totalTasks,
    pendingCount,
    completedCount
  } = useTasks();

  const {
    score,
    streak,
    powerUpActive,
    shouldSpawnBoss,
    addScore,
    resetScore
  } = useScore();

  const {
    gameState,
    soundEnabled,
    bossActive,
    pauseGame,
    triggerStageCleared,
    spawnBoss,
    defeatBoss,
    toggleSound,
    isPlaying
  } = useGameState();

  const [explosions, setExplosions] = useState([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('normal');
  const [spaceshipPosition, setSpaceshipPosition] = useState({ x: 50, y: window.innerHeight / 2 });
  const [soundTriggers, setSoundTriggers] = useState({
    laser: 0,
    explosion: 0,
    powerUp: 0,
    boss: 0
  });

  // Handle spaceship firing
  const handleSpaceshipFire = useCallback(() => {
    setSoundTriggers(prev => ({ ...prev, laser: prev.laser + 1 }));
  }, []);

  // Handle task/enemy destruction
  const handleEnemyDestroy = useCallback((taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      // Create explosion at task position
      setExplosions(prev => [...prev, {
        id: Date.now(),
        position: task.position
      }]);
      
      completeTask(taskId);
      addScore(task.priority === 'high' ? 200 : task.priority === 'normal' ? 100 : 50);
      setSoundTriggers(prev => ({ ...prev, explosion: prev.explosion + 1 }));
      
      // Check if all tasks completed
      if (tasks.length === 1) { // Will be 0 after this task is removed
        triggerStageCleared();
      }
    }
  }, [tasks, completeTask, addScore, triggerStageCleared]);

  // Handle boss destruction
  const handleBossDestroy = useCallback(() => {
    setExplosions(prev => [...prev, {
      id: Date.now(),
      position: { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    }]);
    
    defeatBoss();
    addScore(1000); // Big score for boss
    setSoundTriggers(prev => ({ ...prev, explosion: prev.explosion + 1 }));
  }, [defeatBoss, addScore]);

  // Handle enemies moving off screen
  const handleEnemyOffScreen = useCallback((taskId) => {
    if (taskId === 'boss') {
      defeatBoss();
    }
    // Tasks that move off screen remain in the task list but are no longer visible
  }, [defeatBoss]);

  // Remove explosions after animation
  const handleExplosionComplete = useCallback((explosionId) => {
    setExplosions(prev => prev.filter(exp => exp.id !== explosionId));
  }, []);

  // Add new task
  const handleAddTask = useCallback((e) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      addTask(newTaskText.trim(), newTaskPriority);
      setNewTaskText('');
    }
  }, [newTaskText, newTaskPriority, addTask]);

  // Boss spawning logic
  useEffect(() => {
    if (shouldSpawnBoss && !bossActive && isPlaying) {
      spawnBoss();
      setSoundTriggers(prev => ({ ...prev, boss: prev.boss + 1 }));
    }
  }, [shouldSpawnBoss, bossActive, isPlaying, spawnBoss]);

  // Power-up sound effect
  useEffect(() => {
    if (powerUpActive) {
      setSoundTriggers(prev => ({ ...prev, powerUp: prev.powerUp + 1 }));
    }
  }, [powerUpActive]);

  // Update spaceship position for power orbs
  useEffect(() => {
    const handleMouseMove = (e) => {
      setSpaceshipPosition({
        x: 50,
        y: Math.max(50, Math.min(window.innerHeight - 100, e.clientY))
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black font-arcade">
      {/* Background starfield */}
      <Starfield />

      {/* Sound manager */}
      <SoundManager
        soundEnabled={soundEnabled}
        onLaser={soundTriggers.laser}
        onExplosion={soundTriggers.explosion}
        onPowerUp={soundTriggers.powerUp}
        onBoss={soundTriggers.boss}
      />

      {/* Game elements */}
      {isPlaying && (
        <>
          {/* Spaceship */}
          <Spaceship
            onFire={handleSpaceshipFire}
            powerUpActive={powerUpActive}
            isPlaying={isPlaying}
          />

          {/* Power orbs */}
          {powerUpActive && [...Array(Math.min(streak, 4))].map((_, i) => (
            <PowerOrb
              key={i}
              spaceshipPosition={spaceshipPosition}
              index={i}
            />
          ))}

          {/* Task enemies */}
          {tasks.map(task => (
            <TaskEnemy
              key={task.id}
              task={task}
              onDestroy={handleEnemyDestroy}
              onOffScreen={handleEnemyOffScreen}
              isPlaying={isPlaying}
            />
          ))}

          {/* Boss enemy */}
          {bossActive && (
            <BossEnemy
              onDestroy={handleBossDestroy}
              onOffScreen={handleEnemyOffScreen}
              isPlaying={isPlaying}
            />
          )}

          {/* Explosions */}
          {explosions.map(explosion => (
            <Explosion
              key={explosion.id}
              position={explosion.position}
              onComplete={() => handleExplosionComplete(explosion.id)}
            />
          ))}
        </>
      )}

      {/* HUD */}
      <HUD
        score={score}
        streak={streak}
        pendingCount={pendingCount}
        completedCount={completedCount}
        totalTasks={totalTasks}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
        gameState={gameState}
        onPause={pauseGame}
      />

      {/* Task input panel */}
      <div className="fixed bottom-4 left-4 right-4 z-50 pointer-events-auto">
        <div className="bg-black/90 border-2 border-cyan-400 rounded-lg p-4 max-w-md mx-auto">
          <h3 className="text-cyan-400 font-bold mb-3">MISSION CONTROL</h3>
          <form onSubmit={handleAddTask} className="space-y-3">
            <div>
              <input
                type="text"
                value={newTaskText}
                onChange={(e) => setNewTaskText(e.target.value)}
                placeholder="Enter new enemy target..."
                className="w-full bg-gray-900 border border-cyan-400/50 rounded px-3 py-2 text-cyan-400 placeholder-cyan-400/50 focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div className="flex gap-2">
              <select
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value)}
                className="bg-gray-900 border border-cyan-400/50 rounded px-3 py-2 text-cyan-400 focus:border-cyan-400 focus:outline-none"
              >
                <option value="low">Scout (Low)</option>
                <option value="normal">Fighter (Normal)</option>
                <option value="high">Cruiser (High)</option>
              </select>
              <button
                type="submit"
                className="bg-cyan-400/20 border border-cyan-400 rounded px-4 py-2 text-cyan-400 hover:bg-cyan-400/30 transition-colors"
              >
                DEPLOY
              </button>
            </div>
          </form>
          
          {/* Task management buttons */}
          <div className="flex gap-2 mt-3 text-sm">
            <button
              onClick={clearAllCompleted}
              className="bg-green-400/20 border border-green-400 rounded px-3 py-1 text-green-400 hover:bg-green-400/30 transition-colors"
            >
              Clear Destroyed ({completedCount})
            </button>
            <button
              onClick={resetScore}
              className="bg-red-400/20 border border-red-400 rounded px-3 py-1 text-red-400 hover:bg-red-400/30 transition-colors"
            >
              Reset Mission
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
