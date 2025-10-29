import express from 'express';
import { InitResponse, PlantSeedResponse, WaterPlantResponse, GetPlantStatusResponse, ResetGameResponse, GetLeaderboardResponse } from '../shared/types/api';
import { GameState, SeedType, Leaderboard } from '../shared/types/game';
import { createNewPlant, updatePlantState, waterPlant, createLeaderboardEntry, updateLeaderboard } from '../shared/utils/gameLogic';
import { redis, reddit, createServer, context, getServerPort } from '@devvit/web/server';
import { createPost } from './core/post';

const app = express();

// Middleware for JSON body parsing
app.use(express.json());
// Middleware for URL-encoded body parsing
app.use(express.urlencoded({ extended: true }));
// Middleware for plain text body parsing
app.use(express.text());

const router = express.Router();

// Helper function to get user's game state
async function getUserGameState(username: string): Promise<GameState> {
  const gameStateJson = await redis.get(`plant:${username}`);
  if (!gameStateJson) {
    return { hasPlant: false };
  }
  
  const gameState: GameState = JSON.parse(gameStateJson);
  
  // Update plant state if it exists
  if (gameState.hasPlant && gameState.plant) {
    gameState.plant = updatePlantState(gameState.plant);
  }
  
  return gameState;
}

// Helper function to save user's game state
async function saveUserGameState(username: string, gameState: GameState): Promise<void> {
  await redis.set(`plant:${username}`, JSON.stringify(gameState));
}

// Helper function to get leaderboard
async function getLeaderboard(): Promise<Leaderboard> {
  const leaderboardJson = await redis.get('plant:leaderboard');
  if (!leaderboardJson) {
    return {
      sunflower: [],
      rose: [],
      cactus: [],
    };
  }
  return JSON.parse(leaderboardJson);
}

// Helper function to save leaderboard
async function saveLeaderboard(leaderboard: Leaderboard): Promise<void> {
  await redis.set('plant:leaderboard', JSON.stringify(leaderboard));
}

router.get<{ postId: string }, InitResponse | { status: string; message: string }>(
  '/api/init',
  async (_req, res): Promise<void> => {
    const { postId } = context;

    if (!postId) {
      console.error('API Init Error: postId not found in devvit context');
      res.status(400).json({
        status: 'error',
        message: 'postId is required but missing from context',
      });
      return;
    }

    try {
      const username = await reddit.getCurrentUsername();
      const gameState = await getUserGameState(username ?? 'anonymous');

      res.json({
        type: 'init',
        postId: postId,
        username: username ?? 'anonymous',
        gameState,
      });
    } catch (error) {
      console.error(`API Init Error for post ${postId}:`, error);
      let errorMessage = 'Unknown error during initialization';
      if (error instanceof Error) {
        errorMessage = `Initialization failed: ${error.message}`;
      }
      res.status(400).json({ status: 'error', message: errorMessage });
    }
  }
);

router.post<{ postId: string }, PlantSeedResponse | { status: string; message: string }, { seedType: SeedType }>(
  '/api/plant-seed',
  async (req, res): Promise<void> => {
    const { postId } = context;
    const { seedType } = req.body;
    
    if (!postId) {
      res.status(400).json({
        status: 'error',
        message: 'postId is required',
      });
      return;
    }

    if (!seedType || !['sunflower', 'rose', 'cactus'].includes(seedType)) {
      res.status(400).json({
        status: 'error',
        message: 'Valid seedType is required',
      });
      return;
    }

    try {
      const username = await reddit.getCurrentUsername();
      const currentGameState = await getUserGameState(username ?? 'anonymous');
      
      if (currentGameState.hasPlant) {
        res.status(400).json({
          status: 'error',
          message: 'You already have a plant! Wait for it to die or finish growing.',
        });
        return;
      }

      const newPlant = createNewPlant(seedType);
      const newGameState: GameState = {
        hasPlant: true,
        plant: newPlant,
      };

      await saveUserGameState(username ?? 'anonymous', newGameState);

      res.json({
        type: 'plant-seed',
        postId,
        gameState: newGameState,
      });
    } catch (error) {
      console.error(`API Plant Seed Error for post ${postId}:`, error);
      res.status(400).json({ status: 'error', message: 'Failed to plant seed' });
    }
  }
);

router.post<{ postId: string }, WaterPlantResponse | { status: string; message: string }, unknown>(
  '/api/water-plant',
  async (_req, res): Promise<void> => {
    const { postId } = context;
    
    if (!postId) {
      res.status(400).json({
        status: 'error',
        message: 'postId is required',
      });
      return;
    }

    try {
      const username = await reddit.getCurrentUsername();
      const currentGameState = await getUserGameState(username ?? 'anonymous');
      
      if (!currentGameState.hasPlant || !currentGameState.plant) {
        res.status(400).json({
          status: 'error',
          message: 'You need to plant a seed first!',
        });
        return;
      }

      const { plant: updatedPlant, message } = waterPlant(currentGameState.plant);
      
      // If plant just died, add to leaderboard
      if (!updatedPlant.isAlive && currentGameState.plant.isAlive && updatedPlant.survivalDays >= 1) {
        const leaderboardEntry = createLeaderboardEntry(username || 'anonymous', updatedPlant);
        const currentLeaderboard = await getLeaderboard();
        const updatedLeaderboard = updateLeaderboard(currentLeaderboard, leaderboardEntry);
        await saveLeaderboard(updatedLeaderboard);
      }
      
      const newGameState: GameState = {
        hasPlant: true,
        plant: updatedPlant,
      };

      await saveUserGameState(username ?? 'anonymous', newGameState);

      res.json({
        type: 'water-plant',
        postId,
        gameState: newGameState,
        message,
      });
    } catch (error) {
      console.error(`API Water Plant Error for post ${postId}:`, error);
      res.status(400).json({ status: 'error', message: 'Failed to water plant' });
    }
  }
);

router.get<{ postId: string }, GetPlantStatusResponse | { status: string; message: string }>(
  '/api/plant-status',
  async (_req, res): Promise<void> => {
    const { postId } = context;
    
    if (!postId) {
      res.status(400).json({
        status: 'error',
        message: 'postId is required',
      });
      return;
    }

    try {
      const username = await reddit.getCurrentUsername();
      const gameState = await getUserGameState(username ?? 'anonymous');

      res.json({
        type: 'plant-status',
        postId,
        gameState,
      });
    } catch (error) {
      console.error(`API Plant Status Error for post ${postId}:`, error);
      res.status(400).json({ status: 'error', message: 'Failed to get plant status' });
    }
  }
);

router.post<{ postId: string }, ResetGameResponse | { status: string; message: string }, unknown>(
  '/api/reset-game',
  async (_req, res): Promise<void> => {
    const { postId } = context;
    
    if (!postId) {
      res.status(400).json({
        status: 'error',
        message: 'postId is required',
      });
      return;
    }

    try {
      const username = await reddit.getCurrentUsername();
      const currentGameState = await getUserGameState(username ?? 'anonymous');
      
      // Save to leaderboard if plant existed and was alive for at least 1 day
      if (currentGameState.hasPlant && currentGameState.plant && currentGameState.plant.survivalDays >= 1) {
        const leaderboardEntry = createLeaderboardEntry(username || 'anonymous', currentGameState.plant);
        const currentLeaderboard = await getLeaderboard();
        const updatedLeaderboard = updateLeaderboard(currentLeaderboard, leaderboardEntry);
        await saveLeaderboard(updatedLeaderboard);
      }

      // Reset game state
      const newGameState: GameState = { hasPlant: false };
      await saveUserGameState(username ?? 'anonymous', newGameState);

      res.json({
        type: 'reset-game',
        postId,
        gameState: newGameState,
      });
    } catch (error) {
      console.error(`API Reset Game Error for post ${postId}:`, error);
      res.status(400).json({ status: 'error', message: 'Failed to reset game' });
    }
  }
);

router.get<{ postId: string }, GetLeaderboardResponse | { status: string; message: string }>(
  '/api/leaderboard',
  async (_req, res): Promise<void> => {
    const { postId } = context;
    
    if (!postId) {
      res.status(400).json({
        status: 'error',
        message: 'postId is required',
      });
      return;
    }

    try {
      const leaderboard = await getLeaderboard();

      res.json({
        type: 'leaderboard',
        postId,
        leaderboard,
      });
    } catch (error) {
      console.error(`API Leaderboard Error for post ${postId}:`, error);
      res.status(400).json({ status: 'error', message: 'Failed to get leaderboard' });
    }
  }
);

router.post('/internal/on-app-install', async (_req, res): Promise<void> => {
  try {
    const post = await createPost();

    res.json({
      status: 'success',
      message: `Post created in subreddit ${context.subredditName} with id ${post.id}`,
    });
  } catch (error) {
    console.error(`Error creating post: ${error}`);
    res.status(400).json({
      status: 'error',
      message: 'Failed to create post',
    });
  }
});

router.post('/internal/menu/post-create', async (_req, res): Promise<void> => {
  try {
    const post = await createPost();

    res.json({
      navigateTo: `https://reddit.com/r/${context.subredditName}/comments/${post.id}`,
    });
  } catch (error) {
    console.error(`Error creating post: ${error}`);
    res.status(400).json({
      status: 'error',
      message: 'Failed to create post',
    });
  }
});

// Use router middleware
app.use(router);

// Get port from environment variable with fallback
const port = getServerPort();

const server = createServer(app);
server.on('error', (err) => console.error(`server error; ${err.stack}`));
server.listen(port);
