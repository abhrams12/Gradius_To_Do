import { useState, useCallback } from 'react';

export const useGameState = () => {
  const [gameState, setGameState] = useState('playing'); // 'playing', 'cleared', 'boss', 'paused'
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bossActive, setBossActive] = useState(false);
  const [stageCleared, setStageCleared] = useState(false);

  const startGame = useCallback(() => {
    setGameState('playing');
    setStageCleared(false);
    setBossActive(false);
  }, []);

  const pauseGame = useCallback(() => {
    setGameState(prev => prev === 'paused' ? 'playing' : 'paused');
  }, []);

  const triggerStageCleared = useCallback(() => {
    setGameState('cleared');
    setStageCleared(true);
    // Auto-return to playing after 3 seconds
    setTimeout(() => {
      setGameState('playing');
      setStageCleared(false);
    }, 3000);
  }, []);

  const spawnBoss = useCallback(() => {
    setGameState('boss');
    setBossActive(true);
  }, []);

  const defeatBoss = useCallback(() => {
    setBossActive(false);
    setGameState('playing');
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled(prev => !prev);
  }, []);

  return {
    gameState,
    soundEnabled,
    bossActive,
    stageCleared,
    startGame,
    pauseGame,
    triggerStageCleared,
    spawnBoss,
    defeatBoss,
    toggleSound,
    isPlaying: gameState === 'playing',
    isPaused: gameState === 'paused',
    isCleared: gameState === 'cleared',
    isBossMode: gameState === 'boss'
  };
};
