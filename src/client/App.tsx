import { useState } from 'react';
import { navigateTo } from '@devvit/web/client';
import { usePlantGame } from './hooks/usePlantGame';
import { SeedSelection } from './components/SeedSelection';
import { PlantDisplay } from './components/PlantDisplay';
import { MessageDisplay } from './components/MessageDisplay';
import { Leaderboard } from './components/Leaderboard';
import { ConfirmDialog } from './components/ConfirmDialog';

export const App = () => {
  const { gameState, username, loading, message, leaderboard, plantSeed, waterPlant, resetGame, clearMessage } = usePlantGame();
  const [showSeedSelection, setShowSeedSelection] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handlePlantSeed = async (seedType: any) => {
    await plantSeed(seedType);
    setShowSeedSelection(false);
  };

  const handleRestart = () => {
    setShowSeedSelection(true);
  };

  const handleReset = async () => {
    await resetGame();
    setShowResetConfirm(false);
    setShowSeedSelection(true);
  };

  if (loading && !gameState.hasPlant) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-4xl mb-4">🌱</div>
          <p className="text-gray-600">Loading your garden...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-blue-50">
      <MessageDisplay message={message} onClear={clearMessage} />
      
      {/* Header */}
      <div className="bg-white shadow-sm">
        {/* Header Buttons - Mobile friendly positioning */}
        <div className="flex justify-center gap-2 pt-4 px-4">
          <button
            onClick={() => setShowLeaderboard(true)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            🏆 Rankings
          </button>
          {gameState.hasPlant && (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              🔄 Reset
            </button>
          )}
        </div>
        
        {/* Title */}
        <div className="text-center py-4">
          <h1 className="text-2xl md:text-3xl font-bold text-green-700 mb-2">🌱 Watering Plant Game</h1>
          {username && (
            <p className="text-gray-600">Welcome back, {username}! 👋</p>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {!gameState.hasPlant || showSeedSelection ? (
          <SeedSelection onSelectSeed={handlePlantSeed} loading={loading} />
        ) : gameState.plant ? (
          <PlantDisplay
            plant={gameState.plant}
            onWater={waterPlant}
            onRestart={handleRestart}
            loading={loading}
          />
        ) : null}
      </div>

      {/* Leaderboard Modal */}
      {showLeaderboard && (
        <Leaderboard
          leaderboard={leaderboard}
          currentUser={username}
          onClose={() => setShowLeaderboard(false)}
        />
      )}

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showResetConfirm}
        title="Reset Game"
        message="Are you sure you want to reset your game? Your current plant will be lost, but your score will be saved to the leaderboard if it survived at least 1 day."
        confirmText="Reset Game"
        cancelText="Keep Playing"
        onConfirm={handleReset}
        onCancel={() => setShowResetConfirm(false)}
        type="warning"
      />

      {/* Footer */}
      <footer className="fixed bottom-4 left-1/2 -translate-x-1/2 flex gap-3 text-xs text-gray-500 bg-white px-4 py-2 rounded-full shadow-lg">
        <button
          className="hover:text-green-600 transition-colors"
          onClick={() => navigateTo('https://developers.reddit.com/docs')}
        >
          Docs
        </button>
        <span className="text-gray-300">|</span>
        <button
          className="hover:text-green-600 transition-colors"
          onClick={() => navigateTo('https://www.reddit.com/r/Devvit')}
        >
          r/Devvit
        </button>
        <span className="text-gray-300">|</span>
        <button
          className="hover:text-green-600 transition-colors"
          onClick={() => navigateTo('https://discord.com/invite/R7yu2wh9Qz')}
        >
          Discord
        </button>
      </footer>
    </div>
  );
};
