import { PlantState, SEED_TYPES, PLANT_STAGE_EMOJIS } from '../../shared/types/game';
import { getPlantStatus } from '../../shared/utils/gameLogic';
import { WateringCan } from './WateringCan';

interface PlantDisplayProps {
  plant: PlantState;
  onWater: () => void;
  onRestart: () => void;
  loading: boolean;
}

export function PlantDisplay({ plant, onWater, onRestart, loading }: PlantDisplayProps) {
  const seedInfo = SEED_TYPES[plant.seedType];
  const stageEmoji = PLANT_STAGE_EMOJIS[plant.stage];
  const status = getPlantStatus(plant);
  
  const daysSincePlanted = Math.floor((Date.now() - plant.plantedAt) / (24 * 60 * 60 * 1000));
  const daysSinceWatered = Math.floor((Date.now() - plant.lastWatered) / (24 * 60 * 60 * 1000));
  
  const getStageColor = () => {
    if (!plant.isAlive) return 'text-red-600';
    if (plant.stage === 'flowering') return 'text-purple-600';
    if (plant.stage === 'mature') return 'text-green-600';
    return 'text-green-500';
  };



  return (
    <div className="flex flex-col items-center gap-6 p-4 max-w-lg mx-auto">
      {/* Plant Display Container */}
      <div className="relative w-full h-80 bg-gradient-to-b from-sky-100 to-green-100 rounded-lg border-2 border-green-200 overflow-hidden">
        {/* Interactive Watering Can */}
        {plant.isAlive && (
          <WateringCan
            onWater={onWater}
            disabled={loading}
          />
        )}
        
        {/* Plant Display - Centered */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
          <div className="text-8xl mb-2">{stageEmoji}</div>
          <h2 className={`text-xl font-bold mb-1 ${getStageColor()}`}>
            {seedInfo.name}
          </h2>
          <p className={`text-lg font-medium ${getStageColor()}`}>
            {plant.stage.charAt(0).toUpperCase() + plant.stage.slice(1)}
          </p>
        </div>
      </div>

      {/* Status Message */}
      <div className="text-center">
        <p className="text-gray-700 font-medium">{status}</p>
      </div>

      {/* Plant Stats */}
      <div className="bg-white rounded-lg p-4 w-full shadow-sm border border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-3 text-center">Plant Stats</h3>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="text-center">
            <div className="text-gray-600">Age</div>
            <div className="font-bold text-lg text-green-600">{daysSincePlanted} days</div>
          </div>
          <div className="text-center">
            <div className="text-gray-600">Last watered</div>
            <div className="font-bold text-lg text-blue-600">
              {daysSinceWatered === 0 ? 'Today' : `${daysSinceWatered}d ago`}
            </div>
          </div>
          <div className="text-center">
            <div className="text-gray-600">Total waters</div>
            <div className="font-bold text-lg text-cyan-600">{plant.waterCount}</div>
          </div>
          <div className="text-center">
            <div className="text-gray-600">Status</div>
            <div className={`font-bold text-lg ${plant.isAlive ? 'text-green-600' : 'text-red-600'}`}>
              {plant.isAlive ? 'Alive' : 'Dead'}
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      {!plant.isAlive && (
        <div className="w-full">
          <button
            onClick={onRestart}
            disabled={loading}
            className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Planting...' : '🌱 Plant New Seed'}
          </button>
        </div>
      )}

      {/* Growth Progress */}
      {plant.isAlive && (
        <div className="w-full bg-white rounded-lg p-4 shadow-sm border border-gray-200">
          <h4 className="font-semibold text-gray-900 mb-2 text-center">Growth Progress</h4>
          <div className="flex justify-between text-xs text-gray-500 mb-2">
            <span>🌱 Seed</span>
            <span>🌸 Flowering</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500"
              style={{
                width: `${Math.min((daysSincePlanted / seedInfo.growthTime) * 100, 100)}%`,
              }}
            />
          </div>
          <div className="text-center text-sm text-gray-600 mt-2">
            {Math.round((daysSincePlanted / seedInfo.growthTime) * 100)}% complete
          </div>
        </div>
      )}
    </div>
  );
}
