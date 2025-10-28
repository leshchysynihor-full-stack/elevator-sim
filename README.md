# 🏢 Elevator Simulation MVP

A real-time elevator simulation built with React and TypeScript. Watch elevators move through buildings, handle floor requests, and calculate optimal routing.

## ✨ Features

- 🏗️ **Multiple Buildings**: Simulate different building configurations with varying numbers of floors and elevators
- 🚀 **Real-time Animation**: Smooth, physics-based elevator movement with proper timing
- 📊 **Intelligent Routing**: Call center automatically dispatches the elevator with the best ETA to requested floors
- 🎨 **Beautiful UI**: Modern, responsive design with styled-components
- 🌍 **Internationalization**: Support for multiple languages (English, Polish)
- ⏱️ **ETA Calculation**: Accurate time estimates considering travel time and queue length
- 🔄 **Queue Management**: Visual representation of pending floor requests
- 🎯 **Interactive Controls**: Click any floor number to call the elevator

## 🛠️ Tech Stack

- **React 19.1** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Styled Components** - CSS-in-JS styling
- **Theme UI** - Theme-based styling system with sx prop
- **Radix UI** - Accessible UI primitives
- **Jest** - Testing framework with ts-jest

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd elevator-sim

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will open at `http://localhost:5173`

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run tests once
npm run test:watch   # Run tests in watch mode
```

## 📁 Project Structure

```
src/
├── components/       # React components
│   ├── elevator.tsx # Main elevator component
│   └── lang-select.tsx # Language selector
├── config/          # Configuration files
│   └── buildings.ts # Building configurations
├── context/         # React context providers
│   └── call-center.tsx # Elevator dispatch logic
├── i18n/            # Internationalization
│   ├── en.json      # English translations
│   ├── pl.json      # Polish translations
│   └── index.tsx    # i18n setup
├── logic/           # Business logic
│   ├── eta.ts       # ETA calculation
│   └── eta.test.ts  # ETA tests
├── ui.tsx           # Styled components
├── theme.ts         # Theme configuration
└── App.tsx          # Root component
```

## 🎮 How It Works

### Elevator Mechanics

Each elevator operates in three states:
- **Idle** - Standing still, ready for next request
- **Moving** - Traveling to the target floor
- **Door Open** - Stopped at destination with doors open

### Call Center

The call center acts as a smart dispatcher:
1. When you click a floor number, it calculates the ETA for each elevator
2. Considers current position, queue length, and travel time
3. Automatically selects the elevator with the shortest ETA
4. Adds the floor to that elevator's queue

### Configuration

Currently configured with:
- **Building A**: 6 floors, 1 elevator
- **Building B**: 8 floors, 2 elevators

You can modify these in `src/config/buildings.ts`

### Physics

- Travel speed: **0.58 seconds per floor**
- Door dwell time: **0.9 seconds**
- Movement uses cubic-bezier easing for realistic motion

## 🧪 Testing

The project includes unit tests for the ETA calculation logic:

```bash
npm test
```

## 🎨 UI Features

- **Visual Floor Indicators**: Color-coded states for floors (queued, current, default)
- **Real-time Status**: Current floor, next destination, queue, and direction
- **ETA Display**: Estimated arrival time for the next destination
- **Interactive Floors**: Click any floor to call the elevator
- **Queue Visualization**: See which floors are queued and their order

## 🌐 Internationalization

Switch between languages using the language selector in the top bar. Currently supported:
- 🇬🇧 English
- 🇵🇱 Polish
