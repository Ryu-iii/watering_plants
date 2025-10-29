import { SeedType, SEED_TYPES } from '../../shared/types/game';

interface SeedSelectionProps {
  onSelectSeed: (seedType: SeedType) => void;
  loading: boolean;
}

export function SeedSelection({ onSelectSeed, loading }: SeedSelectionProps) {
  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Choose Your Starter Plant! 🌱</h2>
        <p className="text-gray-600">Select one of these three seeds to begin your plant care journey</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
        {Object.values(SEED_TYPES).map((seed) => (
          <button
            key={seed.type}
            onClick={() => onSelectSeed(seed.type)}
            disabled={loading}
            className="flex flex-col items-center p-6 bg-white border-2 border-gray-200 rounded-lg hover:border-green-400 hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="text-6xl mb-3">{seed.emoji}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{seed.name}</h3>
            <p className="text-sm text-gray-600 text-center mb-3">{seed.description}</p>
            <div className="text-xs text-gray-500 space-y-1">
              <div>Growth time: {seed.growthTime} days</div>
              <div>Water needs: {seed.waterNeeds}x per day</div>
            </div>
          </button>
        ))}
      </div>
      
      <div className="text-center text-sm text-gray-500 max-w-md">
        <p>💡 Tip: Each plant has different care requirements. Choose wisely!</p>
      </div>
    </div>
  );
}