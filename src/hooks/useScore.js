import { useState, useCallback } from 'react';

export const useScore = () => {
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [powerUpActive, setPowerUpActive] = useState(false);
  const [recentCompletions, setRecentCompletions] = useState([]);

  const addScore = useCallback((points = 100) => {
    setScore(prev => prev + points);
    setStreak(prev => prev + 1);
    
    // Track recent completions for Easter egg
    const now = Date.now();
    setRecentCompletions(prev => {
      const recent = [...prev, now].filter(time => now - time < 10000); // Last 10 seconds
      return recent;
    });

    // Activate power-up after 3 consecutive completions
    if (streak >= 2) {
      setPowerUpActive(true);
      setTimeout(() => setPowerUpActive(false), 5000); // 5 second power-up
    }
  }, [streak]);

  const resetStreak = useCallback(() => {
    setStreak(0);
    setPowerUpActive(false);
  }, []);

  const resetScore = useCallback(() => {
    setScore(0);
    setStreak(0);
    setPowerUpActive(false);
    setRecentCompletions([]);
  }, []);

  // Check if boss should spawn (>5 tasks in 10 seconds)
  const shouldSpawnBoss = recentCompletions.length > 5;

  return {
    score,
    streak,
    powerUpActive,
    shouldSpawnBoss,
    addScore,
    resetStreak,
    resetScore
  };
};
