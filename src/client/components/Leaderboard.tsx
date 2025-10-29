import { useState } from 'react';
import { Leaderboard as LeaderboardType, SeedType, SEED_TYPES } from '../../shared/types/game';

interface LeaderboardProps {
  leaderboard: LeaderboardType;
  currentUser: string;
  onClose: () => void;
}

export function Leaderboard({ leaderboard, currentUser, onClose }: LeaderboardProps) {
  const [selectedTab, setSelectedTab] = useState<SeedType>('sunflower');
  


  const formatStage = (stage: string) => {
    return stage.charAt(0).toUpperCase() + stage.slice(1);
  };

  const getRankEmoji = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `${rank}.`;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold">🏆 Leaderboard</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl font-bold"
            >
              ×
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          {Object.values(SEED_TYPES).map((seed) => (
            <button
              key={seed.type}
              onClick={() => setSelectedTab(seed.type)}
              className={`flex-1 py-3 px-2 text-sm font-medium transition-colors ${
                selectedTab === seed.type
                  ? 'bg-green-100 text-green-700 border-b-2 border-green-500'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <span className="text-lg">{seed.emoji}</span>
                <span>{seed.name}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Leaderboard Content */}
        <div className="p-4 max-h-96 overflow-y-auto">
          {leaderboard[selectedTab].length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              <div className="text-4xl mb-2">🌱</div>
              <p>No entries yet for {SEED_TYPES[selectedTab].name}!</p>
              <p className="text-sm mt-1">Be the first to grow one!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {leaderboard[selectedTab].map((entry, index) => (
                <div
                  key={`${entry.username}-${entry.timestamp}`}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    entry.username === currentUser
                      ? 'bg-yellow-50 border-yellow-300'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold min-w-[2rem]">
                      {getRankEmoji(index + 1)}
                    </span>
                    <div>
                      <div className="font-medium text-gray-900">
                        {entry.username === currentUser ? 'You' : entry.username}
                      </div>
                      <div className="text-sm text-gray-600">
                        {formatStage(entry.maxStage)} stage
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-green-600">
                      {entry.survivalDays} days
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-4 py-3 text-center">
          <p className="text-xs text-gray-600">
            Rankings based on survival days and max stage reached
          </p>
        </div>
      </div>
    </div>
  );
}
