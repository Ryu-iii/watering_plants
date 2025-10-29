import { context, reddit } from '@devvit/web/server';

export const createPost = async () => {
  const { subredditName } = context;
  if (!subredditName) {
    throw new Error('subredditName is required');
  }

  return await reddit.submitCustomPost({
    splash: {
      // Splash Screen Configuration
      appDisplayName: 'Watering Plant Game',
      backgroundUri: 'default-splash.png',
      buttonLabel: '🌱 Start Growing',
      description: 'Grow and care for your virtual plant! Choose from 3 starter seeds and watch them flourish with proper care.',
      heading: '🌻 Virtual Plant Care Game',
      appIconUri: 'default-icon.png',
    },
    postData: {
      gameType: 'plant-care',
      version: '1.0',
    },
    subredditName: subredditName,
    title: '🌱 Watering Plant Game - Grow Your Virtual Garden!',
  });
};
