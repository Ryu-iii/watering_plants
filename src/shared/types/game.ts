export type SeedType = 'sunflower' | 'rose' | 'cactus';

export type PlantStage = 'seed' | 'sprout' | 'young' | 'mature' | 'flowering' | 'dead';

export type PlantState = {
  seedType: SeedType;
  stage: PlantStage;
  lastWatered: number; // timestamp
  plantedAt: number; // timestamp
  waterCount: number;
  isAlive: boolean;
};

export type GameState = {
  hasPlant: boolean;
  plant?: PlantState;
};

export type SeedInfo = {
  type: SeedType;
  name: string;
  description: string;
  emoji: string;
  growthTime: number; // days to reach flowering stage
  waterNeeds: number; // waters per day needed for optimal growth
};

export const SEED_TYPES: Record<SeedType, SeedInfo> = {
  sunflower: {
    type: 'sunflower',
    name: 'Sunflower',
    description: 'A cheerful flower that loves the sun',
    emoji: '🌻',
    growthTime: 7,
    waterNeeds: 2,
  },
  rose: {
    type: 'rose',
    name: 'Rose',
    description: 'A beautiful but delicate flower',
    emoji: '🌹',
    growthTime: 10,
    waterNeeds: 3,
  },
  cactus: {
    type: 'cactus',
    name: 'Cactus',
    description: 'A hardy desert plant that needs little water',
    emoji: '🌵',
    growthTime: 14,
    waterNeeds: 1,
  },
};

export const PLANT_STAGE_EMOJIS: Record<PlantStage, string> = {
  seed: '🌱',
  sprout: '🌿',
  young: '🪴',
  mature: '🌳',
  flowering: '🌸',
  dead: '💀',
};

// Game constants
export const DAYS_TO_SPROUT = 2;
export const DAYS_TO_DIE_WITHOUT_WATER = 3;
export const MS_PER_DAY = 24 * 60 * 60 * 1000;