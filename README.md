# ⚔️ DEV DUNGEON — RPG Portfolio

A premium, interactive RPG text adventure portfolio website built with React 18, Vite 5, and TypeScript.

## 🌟 Overview

"Dev Dungeon" is not your typical portfolio. It's a playable game where recruiters, peers, and clients can explore multiple rooms, interact with NPCs, collect items, and uncover professional achievements, projects, and skills. To unlock the final contact information, explorers must defeat the "Great Bug" in a 4-phase turn-based boss battle.

## 🛠 Tech Stack

- **Core**: React 18, Vite 5, TypeScript
- **State Management**: Zustand + Immer
- **Animations**: Framer Motion, GSAP
- **Styling**: Tailwind CSS v3 (Custom Dark Fantasy Design System)
- **Audio**: Tone.js (Synthesized RPG sounds)
- **Persistence**: IndexedDB (via idb-keyval) for progress saving
- **Validation**: Zod (Runtime schema validation)
- **Icons**: Lucide React
- **Particles**: tsParticles (Ember effect)

## 🎮 Gameplay Features

- **13 Unique Rooms**: Explore the Crystal Cavern (Skills), The Archive (Projects), Hall of Origins (About), and more.
- **Turn-Based Combat**: A sophisticated boss fight with moves like `ATTACK`, `MAGIC`, `DEBUG`, and `DEFEND`.
- **NPC System**: 13 interactive NPCs with unique dialogue and lore.
- **Persistence**: Progress is automatically saved to your browser.
- **Interactive Console**: Type commands like `LOOK`, `TALK`, `GO NORTH`, or use the touch-friendly Action Bar.
- **Achievements**: 15 unlockable achievements with professional "Dev Facts."

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone [repository-url]
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 📜 Configuration

Personal data (skills, projects, work history) is managed in `src/data/personal.ts`.

## 🛡 License

MIT
