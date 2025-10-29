# 🌱 Watering Plant Game

A virtual plant care game built with React and Devvit for Reddit where players nurture digital plants through interactive drag-and-drop watering mechanics. Choose from three unique starter seeds and compete on global leaderboards while watching your plant grow through realistic growth stages!

## 🎮 What This Game Is

The Watering Plant Game is an engaging virtual gardening experience that combines real-time plant care simulation with competitive leaderboards. Players select from three distinct plant types, each with unique care requirements and growth timelines. The game features an innovative drag-and-drop watering system where players physically drag a watering can over their plant to provide care, creating an intuitive and satisfying interaction model.

The game runs entirely within Reddit posts using Devvit, allowing seamless integration with Reddit's social features while maintaining persistent game state across sessions. Players can track their plant's health, growth progress, and survival statistics while competing against other Reddit users on plant-specific leaderboards.

## 🌟 What Makes This Game Innovative

### Interactive Drag-and-Drop Watering System
- **Physical Watering Mechanics**: Drag a watering can directly over your plant to water it, with visual water droplet animations
- **Realistic Interaction**: The watering can responds to mouse/touch input with rotation and scaling effects during dragging
- **Boundary-Constrained Movement**: Smart container bounds prevent the watering can from being dragged outside the game area
- **Visual Feedback**: Animated water droplets appear when the watering can is positioned over the plant
- **Mobile-Optimized**: Full touch support for mobile Reddit users with responsive drag mechanics

### Intelligent Plant Care System
- **Dynamic Growth Calculation**: Plant growth is calculated based on both time elapsed and care quality (watering frequency)
- **Realistic Care Requirements**: Each plant species has scientifically-inspired watering needs and growth timelines
- **Smart Status Messages**: Context-aware status updates that guide players on when and how to care for their plants
- **Overwatering Prevention**: Built-in cooldown system prevents plant damage from excessive watering (6-hour minimum between waterings)
- **Death Prevention Warnings**: Progressive warning system alerts players when plants are at risk

### Competitive Social Features
- **Species-Specific Leaderboards**: Separate rankings for Sunflower, Rose, and Cactus growers
- **Dual Ranking System**: Rankings based on both survival days and maximum growth stage achieved
- **Persistent Achievement Tracking**: Automatic leaderboard updates when plants die or games are reset
- **Reddit Integration**: Seamless username integration and social comparison features
- **Top 10 Rankings**: Competitive leaderboards showing the best performers for each plant type

### Real-Time Progression System
- **Auto-Refresh Mechanics**: Plant status updates automatically every 30 seconds
- **Visual Growth Indicators**: Progress bars and emoji-based stage representations
- **Time-Sensitive Gameplay**: Plants continue growing and aging even when players are offline
- **Survival Tracking**: Detailed statistics on plant age, watering history, and survival metrics
- **Persistent State**: Game state is saved and restored across Reddit sessions

## 🎮 How to Play - Step by Step

### Getting Started
1. **Launch the Game**: Click the "🌱 Start Growing" button on the Reddit post splash screen
2. **Choose Your Plant**: Select from three starter seeds:
   - **Sunflower** 🌻: Moderate care, 7 days to bloom, needs 2 waters per day
   - **Rose** 🌹: High maintenance, 10 days to bloom, needs 3 waters per day  
   - **Cactus** 🌵: Low maintenance, 14 days to bloom, needs 1 water per day
3. **Plant Your Seed**: Click on your chosen seed to plant it in your virtual garden

### Daily Plant Care
4. **Water Your Plant**: 
   - Locate the watering can (🪣) in the game area
   - Click and drag the watering can over your plant (large emoji in the center)
   - Release when positioned over the plant to water it
   - Watch for water droplet animations (💧💧💧) confirming successful watering
   - The watering can will automatically return to its starting position after watering
5. **Monitor Plant Health**: 
   - Check the plant stats panel for age, last watered time, and total water count
   - Watch the growth progress bar to track development toward flowering
   - Read status messages for care guidance and plant condition updates
   - Pay attention to color-coded status indicators (green = healthy, orange = needs water, red = critical)

### Growth and Progression
6. **Watch Your Plant Grow**: Plants progress through 5 distinct stages:
   - **Seed** 🌱: Initial planted state (requires 2 days + daily watering to sprout)
   - **Sprout** 🌿: First growth stage after successful germination
   - **Young** 🪴: Developing plant with visible growth
   - **Mature** 🌳: Fully developed plant structure
   - **Flowering** 🌸: Final beautiful blooming stage
7. **Maintain Consistent Care**: 
   - Water at least once per day (but no more than once per 6 hours)
   - Different plants need different watering frequencies for optimal growth
   - Plants will die if not watered for 3 consecutive days
   - Watch for warning messages when your plant becomes thirsty

### Competitive Features
8. **Track Your Progress**: 
   - View detailed plant statistics including survival days and growth stage
   - Monitor your plant's health status and care history
   - Watch the growth progress bar fill as your plant develops
9. **Compete on Leaderboards**: 
   - Click the "🏆 Rankings" button to view global leaderboards
   - Browse separate tabs for each plant species (Sunflower, Rose, Cactus)
   - See top 10 players ranked by survival days and maximum growth stage achieved
   - Your entries are highlighted in yellow when you appear on the leaderboard
10. **Start New Challenges**: 
    - When your plant dies, click "🌱 Plant New Seed" to try again
    - Try different plant species to master all three care styles
    - Use the "🔄 Reset" button to start over and improve your leaderboard position
    - Confirm reset actions through the safety dialog to prevent accidental resets

### Advanced Tips
- **Optimal Watering**: Each plant species has different optimal watering schedules - follow the care requirements for best results
- **Timing Strategy**: Plants continue growing in real-time, so consistent daily check-ins yield the best results
- **Leaderboard Strategy**: Longer survival times and reaching the flowering stage both contribute to higher leaderboard rankings
- **Species Mastery**: Try all three plant types to understand their unique care patterns and growth characteristics
- **Mobile Play**: The game is fully optimized for mobile devices with touch-friendly drag controls

## 🛠 Development

### Quick Start
```bash
npm install
npm run dev
```

### Project Structure
```
src/
├── client/           # React frontend
│   ├── components/   # UI components
│   ├── hooks/        # Custom React hooks
│   └── App.tsx       # Main app component
├── server/           # Express backend
│   ├── core/         # Business logic
│   └── index.ts      # API endpoints
└── shared/           # Shared types and utilities
    ├── types/        # TypeScript definitions
    └── utils/        # Game logic utilities
```

### Key Components
- **SeedSelection**: Choose your starter plant
- **PlantDisplay**: View plant status and water it
- **MessageDisplay**: Show game feedback
- **usePlantGame**: Main game state management hook

### API Endpoints
- `GET /api/init` - Initialize game state
- `POST /api/plant-seed` - Plant a new seed
- `POST /api/water-plant` - Water your plant
- `GET /api/plant-status` - Get current plant status

## 🚀 Deployment

```bash
npm run build
npm run deploy
npm run launch
```

## 🎯 Game Tips

- Water your plant regularly but don't overwater (max once per 6 hours)
- Different plants have different care requirements
- Check back daily to keep your plant healthy
- Watch the growth progress bar to track development
- Dead plants can be replaced with new seeds

Enjoy growing your virtual garden! 🌻🌹🌵
