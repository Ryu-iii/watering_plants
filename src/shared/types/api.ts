import { GameState, Leaderboard } from './game';

// API Response Types
export type InitResponse = {
  type: 'init';
  postId: string;
  username: string;
  gameState: GameState;
};

export type PlantSeedResponse = {
  type: 'plant-seed';
  postId: string;
  gameState: GameState;
};

export type WaterPlantResponse = {
  type: 'water-plant';
  postId: string;
  gameState: GameState;
  message: string;
};

export type GetPlantStatusResponse = {
  type: 'plant-status';
  postId: string;
  gameState: GameState;
};

export type ResetGameResponse = {
  type: 'reset-game';
  postId: string;
  gameState: GameState;
};

export type GetLeaderboardResponse = {
  type: 'leaderboard';
  postId: string;
  leaderboard: Leaderboard;
};
