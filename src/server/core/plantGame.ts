import { PlantState, SeedType, PlantStage, GameState } from '../../shared/types/api';

const DAYS_TO_SPROUT = 2;
const DAYS_TO_DIE = 3;
const DAY_IN_MS = 24 * 60 * 60 * 1000;

export class PlantGameLogic {
  static createPlant(seedType: SeedType): PlantState {
    const now = Date.now();
    return {
      seedType,
      stage: 'seed',
      lastWatered: now,
      plantedAt: now,
      waterCount: 0,
      isAlive: true,
    };
  }

  static calculatePlantStage(plant: PlantState): PlantStage {
    if (!plant.isAlive) return 'dead';

    const now = Date.now();
    const daysSincePlanted = (now - plant.plantedAt) / DAY_IN_MS;
    const daysSinceWatered = (now - plant.lastWatered) / DAY_IN_MS;

    // Check if plant died from lack of water
    if (daysSinceWatered >= DAYS_TO_DIE) {
      return 'dead';
    }

    // Check if seed should sprout (2 days + watered at least once per day)
    if (plant.stage === 'seed') {
      const requiredWaters = Math.floor(daysSincePlanted);
      if (daysSincePlanted >= DAYS_TO_SPROUT && plant.waterCount >= requiredWaters) {
        return 'sprout';
      }
      return 'seed';
    }

    // Growth stages based on water count
    if (plant.waterCount >= 20) return 'flowering';
    if (plant.waterCount >= 15) return 'mature';
    if (plant.waterCount >= 10) return 'young';
    if (plant.waterCount >= 5) return 'sprout';

    return plant.stage;
  }

  static waterPlant(plant: PlantState): { plant: PlantState; message: string } {
    const now = Date.now();
    const daysSinceWatered = (now - plant.lastWatered) / DAY_IN_MS;

    // Check if plant is dead
    if (!plant.isAlive || daysSinceWatered >= DAYS_TO_DIE) {
      return {
        plant: { ...plant, isAlive: false, stage: 'dead' },
        message: 'Your plant has died from neglect. Plant a new seed to start over.',
      };
    }

    // Check if already watered today (within 12 hours)
    if (daysSinceWatered < 0.5) {
      return {
        plant,
        message: 'Your plant is already well-watered! Come back later.',
      };
    }

    // Water the plant
    const updatedPlant: PlantState = {
      ...plant,
      lastWatered: now,
      waterCount: plant.waterCount + 1,
    };

    // Update stage
    updatedPlant.stage = this.calculatePlantStage(updatedPlant);

    let message = 'Plant watered successfully! 💧';
    if (updatedPlant.stage !== plant.stage) {
      message = `Your plant grew to ${updatedPlant.stage} stage! 🌱`;
    }

    return { plant: updatedPlant, message };
  }

  static updatePlantStatus(plant: PlantState): PlantState {
    const updatedStage = this.calculatePlantStage(plant);
    return {
      ...plant,
      stage: updatedStage,
      isAlive: updatedStage !== 'dead',
    };
  }
}
