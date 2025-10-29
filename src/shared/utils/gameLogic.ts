import { PlantState, PlantStage, SeedType, DAYS_TO_SPROUT, DAYS_TO_DIE_WITHOUT_WATER, MS_PER_DAY, SEED_TYPES, LeaderboardEntry, Leaderboard } from '../types/game';

export function createNewPlant(seedType: SeedType): PlantState {
  const now = Date.now();
  return {
    seedType,
    stage: 'seed',
    lastWatered: now,
    plantedAt: now,
    waterCount: 1, // Initial watering when planted
    isAlive: true,
    survivalDays: 0,
  };
}

export function calculatePlantStage(plant: PlantState): PlantStage {
  if (!plant.isAlive) return 'dead';
  
  const now = Date.now();
  const daysSincePlanted = (now - plant.plantedAt) / MS_PER_DAY;
  const daysSinceWatered = (now - plant.lastWatered) / MS_PER_DAY;
  
  // Check if plant should die from lack of water
  if (daysSinceWatered >= DAYS_TO_DIE_WITHOUT_WATER) {
    return 'dead';
  }
  
  // Check if seed should sprout (needs to be watered at least once per day for 2 days)
  if (plant.stage === 'seed') {
    if (daysSincePlanted >= DAYS_TO_SPROUT && plant.waterCount >= DAYS_TO_SPROUT) {
      return 'sprout';
    }
    return 'seed';
  }
  
  // Calculate growth based on watering frequency and time
  const seedInfo = SEED_TYPES[plant.seedType];
  const optimalWatersNeeded = seedInfo.waterNeeds * daysSincePlanted;
  const waterRatio = Math.min(plant.waterCount / optimalWatersNeeded, 1);
  
  // Growth stages based on time and care
  if (daysSincePlanted >= seedInfo.growthTime && waterRatio >= 0.8) {
    return 'flowering';
  } else if (daysSincePlanted >= seedInfo.growthTime * 0.7 && waterRatio >= 0.6) {
    return 'mature';
  } else if (daysSincePlanted >= seedInfo.growthTime * 0.4 && waterRatio >= 0.4) {
    return 'young';
  } else if (daysSincePlanted >= DAYS_TO_SPROUT) {
    return 'sprout';
  }
  
  return plant.stage;
}

export function updatePlantState(plant: PlantState): PlantState {
  const newStage = calculatePlantStage(plant);
  const isAlive = newStage !== 'dead';
  const now = Date.now();
  const survivalDays = Math.floor((now - plant.plantedAt) / MS_PER_DAY);
  
  return {
    ...plant,
    stage: newStage,
    isAlive,
    survivalDays: isAlive ? survivalDays : plant.survivalDays, // Keep last survival days if dead
  };
}

export function waterPlant(plant: PlantState): { plant: PlantState; message: string } {
  if (!plant.isAlive) {
    return { plant, message: "You can't water a dead plant! 💀" };
  }
  
  const now = Date.now();
  const daysSinceWatered = (now - plant.lastWatered) / MS_PER_DAY;
  
  // Prevent overwatering (max once per 6 hours)
  if (daysSinceWatered < 0.25) {
    return { plant, message: "Your plant doesn't need water yet! 💧" };
  }
  
  const updatedPlant = updatePlantState({
    ...plant,
    lastWatered: now,
    waterCount: plant.waterCount + 1,
  });
  
  const messages = [
    "Your plant drinks happily! 🌱💧",
    "Glug glug! Your plant is refreshed! 🌿",
    "Your plant thanks you for the water! 🪴✨",
    "Splash! Your plant is growing strong! 🌳💪",
  ];
  
  const message = messages[Math.floor(Math.random() * messages.length)];
  
  return { plant: updatedPlant, message };
}

export function getPlantStatus(plant: PlantState): string {
  const now = Date.now();
  const daysSinceWatered = (now - plant.lastWatered) / MS_PER_DAY;
  const daysSincePlanted = (now - plant.plantedAt) / MS_PER_DAY;
  
  if (!plant.isAlive) {
    return "Your plant has died from neglect. Plant a new seed to start over! 💀";
  }
  
  if (daysSinceWatered >= 2) {
    return "Your plant is very thirsty! Water it soon or it might die! 🥵";
  } else if (daysSinceWatered >= 1) {
    return "Your plant could use some water! 🌱💧";
  } else if (plant.stage === 'seed' && daysSincePlanted >= DAYS_TO_SPROUT) {
    return "Your seed is ready to sprout! Keep watering! 🌱";
  } else if (plant.stage === 'flowering') {
    return "Your plant is in full bloom! Beautiful! 🌸✨";
  } else {
    return "Your plant is happy and healthy! 😊";
  }
}

export function createLeaderboardEntry(username: string, plant: PlantState): LeaderboardEntry {
  return {
    username: username,
    seedType: plant.seedType,
    survivalDays: plant.survivalDays,
    maxStage: plant.stage,
    timestamp: Date.now(),
  };
}

export function updateLeaderboard(
  currentLeaderboard: Leaderboard,
  entry: LeaderboardEntry
): Leaderboard {
  const seedTypeBoard = [...currentLeaderboard[entry.seedType]];
  
  // Remove any existing entry for this user
  const filteredBoard = seedTypeBoard.filter(e => e.username !== entry.username);
  
  // Add new entry
  filteredBoard.push(entry);
  
  // Sort by survival days (descending), then by max stage reached
  filteredBoard.sort((a, b) => {
    if (a.survivalDays !== b.survivalDays) {
      return b.survivalDays - a.survivalDays;
    }
    // Stage priority: flowering > mature > young > sprout > seed
    const stagePriority: Record<PlantStage, number> = { flowering: 5, mature: 4, young: 3, sprout: 2, seed: 1, dead: 0 };
    return stagePriority[b.maxStage] - stagePriority[a.maxStage];
  });
  
  // Keep only top 10
  const topEntries = filteredBoard.slice(0, 10);
  
  return {
    ...currentLeaderboard,
    [entry.seedType]: topEntries,
  };
}
