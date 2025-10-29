import { useState, useEffect, useCallback } from 'react';
import { GameState, SeedType, Leaderboard } from '../../shared/types/game';
import { InitResponse, PlantSeedResponse, WaterPlantResponse, GetPlantStatusResponse, ResetGameResponse, GetLeaderboardResponse } from '../../shared/types/api';

export function usePlantGame() {
  const [gameState, setGameState] = useState<GameState>({ hasPlant: false });
  const [username, setUsername] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string>('');
  const [leaderboard, setLeaderboard] = useState<Leaderboard>({ sunflower: [], rose: [], cactus: [] });

  const fetchInitialData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/init');
      const data: InitResponse = await response.json();
      
      setGameState(data.gameState);
      setUsername(data.username);
    } catch (error) {
      console.error('Failed to fetch initial data:', error);
      setMessage('Failed to load game data');
    } finally {
      setLoading(false);
    }
  }, []);

  const plantSeed = useCallback(async (seedType: SeedType) => {
    try {
      setLoading(true);
      const response = await fetch('/api/plant-seed', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ seedType }),
      });
      
      if (!response.ok) {
        const error = await response.json();
        setMessage(error.message || 'Failed to plant seed');
        return;
      }
      
      const data: PlantSeedResponse = await response.json();
      setGameState(data.gameState);
      setMessage(`You planted a ${seedType} seed! 🌱`);
    } catch (error) {
      console.error('Failed to plant seed:', error);
      setMessage('Failed to plant seed');
    } finally {
      setLoading(false);
    }
  }, []);

  const waterPlant = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/water-plant', {
        method: 'POST',
      });
      
      if (!response.ok) {
        const error = await response.json();
        setMessage(error.message || 'Failed to water plant');
        return;
      }
      
      const data: WaterPlantResponse = await response.json();
      setGameState(data.gameState);
      setMessage(data.message);
    } catch (error) {
      console.error('Failed to water plant:', error);
      setMessage('Failed to water plant');
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshPlantStatus = useCallback(async () => {
    try {
      const response = await fetch('/api/plant-status');
      const data: GetPlantStatusResponse = await response.json();
      setGameState(data.gameState);
    } catch (error) {
      console.error('Failed to refresh plant status:', error);
    }
  }, []);

  const resetGame = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/reset-game', {
        method: 'POST',
      });
      
      if (!response.ok) {
        const error = await response.json();
        setMessage(error.message || 'Failed to reset game');
        return;
      }
      
      const data: ResetGameResponse = await response.json();
      setGameState(data.gameState);
      setMessage('Game reset! Choose a new seed to start over. 🌱');
    } catch (error) {
      console.error('Failed to reset game:', error);
      setMessage('Failed to reset game');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchLeaderboard = useCallback(async () => {
    try {
      const response = await fetch('/api/leaderboard');
      if (!response.ok) {
        return;
      }
      const data: GetLeaderboardResponse = await response.json();

      setLeaderboard(data.leaderboard);
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error);
    }
  }, []);

  const clearMessage = useCallback(() => {
    setMessage('');
  }, []);

  useEffect(() => {
    fetchInitialData();
    fetchLeaderboard();
  }, [fetchInitialData, fetchLeaderboard]);

  // Auto-refresh plant status every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refreshPlantStatus();
      fetchLeaderboard();
    }, 30000);
    return () => clearInterval(interval);
  }, [refreshPlantStatus, fetchLeaderboard]);

  return {
    gameState,
    username,
    loading,
    message,
    leaderboard,
    plantSeed,
    waterPlant,
    resetGame,
    refreshPlantStatus,
    fetchLeaderboard,
    clearMessage,
  };
}
