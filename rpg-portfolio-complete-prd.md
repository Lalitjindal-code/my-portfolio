# ⚔️ DEV DUNGEON — RPG PORTFOLIO
## Complete Product Requirements Document + AI IDE Phase Prompts
### Version 2.0 | Modern Tech Stack | Production Ready

---

> **Document Purpose:** Yeh document ek complete PRD (Product Requirements Document) hai jo ek RPG-style portfolio website banane ke liye use hoga. Isme product vision, technical architecture, design system, aur 6 phase-wise AI IDE prompts hain. Har prompt seedha Cursor / Windsurf / GitHub Copilot mein paste karo.

---

# ═══════════════════════════════════════════════════════════
# PART 1 — PRODUCT REQUIREMENTS DOCUMENT (PRD)
# ═══════════════════════════════════════════════════════════

---

## 1.1 PRODUCT OVERVIEW

| Field              | Details                                                                 |
|--------------------|-------------------------------------------------------------------------|
| Product Name       | Dev Dungeon — A Portfolio Adventure                                     |
| Product Type       | Interactive RPG Text Adventure Portfolio Website                        |
| Owner              | [Your Name] — Frontend Developer                                        |
| Version            | 2.0                                                                     |
| Status             | In Development                                                          |
| Target Launch      | [Your Target Date]                                                      |
| Primary URL        | [yourname].vercel.app / [yourname].dev                                  |

---

## 1.2 PROBLEM STATEMENT

Standard portfolio websites are boring. Recruiters see hundreds of identical card-grid layouts with the same "About Me / Projects / Contact" structure every day. A talented frontend developer has an opportunity to demonstrate their actual skills — creativity, animation, interactivity, state management, architecture — through the portfolio itself, not just what the portfolio describes.

**Current gap in the market:** No developer has shipped a fully playable RPG dungeon crawler as their portfolio. This is a defensible, viral, memorable format that functions as both a portfolio AND a proof-of-work.

---

## 1.3 PRODUCT VISION

> *"The portfolio IS the project. If someone explores a dungeon you built, defeats a boss you designed, and unlocks your contact info as a reward — they have already seen your work in action."*

A visitor who plays Dev Dungeon for 10 minutes has experienced:
- Your ability to architect a complex stateful application
- Your design taste and attention to detail
- Your creativity and personality
- Your actual technical skills (listed inside the game)
- Your shipped projects (discoverable as lore items)

---

## 1.4 TARGET USERS

### Primary Users
| User Type          | Goal                                    | What They Need                              |
|--------------------|-----------------------------------------|---------------------------------------------|
| Technical Recruiter| Evaluate frontend dev skills            | Proof of creativity + actual skill evidence |
| CTO / Tech Lead    | Assess culture fit + technical depth    | Complexity handling + code quality signals  |
| Freelance Client   | Find a reliable, creative dev           | Project proof + contact pathway             |
| Fellow Developer   | Appreciate the craft                    | Easter eggs + technical depth to discover   |

### Secondary Users
| User Type          | Goal                                    |
|--------------------|-----------------------------------------|
| Developer Community| Share on Twitter/X, Dev.to, Reddit      |
| Design Community   | Inspiration for creative portfolios     |

---

## 1.5 SUCCESS METRICS

| Metric                        | Target         | Measurement Method              |
|-------------------------------|----------------|---------------------------------|
| Avg session duration          | > 6 minutes    | Vercel Analytics / Plausible    |
| Boss fight completion rate    | > 40%          | Custom event tracking           |
| Contact info reveal rate      | > 25%          | Custom event tracking           |
| Social shares                 | > 100 in week 1| Twitter/X analytics             |
| Recruiter contact rate        | > 3/month      | EmailJS / Resend logs           |
| Page load time (LCP)          | < 1.5s         | Lighthouse / Core Web Vitals    |
| Lighthouse Performance Score  | > 95           | Lighthouse CI                   |
| Mobile experience rating      | Fully playable | Manual QA on 375px viewport     |

---

## 1.6 USER STORIES

### Must Have (MVP)
```
US-01: As a visitor, I want to see an impressive title screen so I immediately understand this is unlike any portfolio I've seen before.
US-02: As a visitor, I want to enter my name so the game feels personalized to me.
US-03: As a visitor, I want to explore multiple rooms so I can discover the developer's skills at my own pace.
US-04: As a visitor, I want to read NPC dialogue so the content is delivered entertainingly rather than as a boring list.
US-05: As a visitor, I want to fight a boss so there is a satisfying challenge before accessing contact info.
US-06: As a visitor, I want to unlock contact info after winning so the mechanic feels rewarding.
US-07: As a recruiter, I want to be able to find all portfolio information (skills, projects, experience) within 10 minutes.
US-08: As a visitor, I want the game to save my progress so I can return later.
US-09: As a visitor, I want both keyboard commands and clickable buttons so the game is accessible without reading docs.
US-10: As a mobile user, I want a functional experience on my phone.
```

### Should Have
```
US-11: As an explorer, I want hidden rooms so there's replay value and discovery for curious visitors.
US-12: As a developer visitor, I want easter eggs so I feel rewarded for trying things.
US-13: As a visitor, I want achievements so I have a clear sense of completeness.
US-14: As a visitor, I want a shareable score card so I can show others.
US-15: As a visitor, I want sound effects so the atmosphere is immersive.
```

### Nice to Have
```
US-16: As a visitor, I want a dark/light theme toggle so I can choose my preference.
US-17: As a visitor, I want a fullscreen mode for complete immersion.
US-18: As a returning visitor, I want a "resume from boss fight" option.
US-19: As a visitor, I want keyboard shortcut hints so I feel like a power user.
```

---

## 1.7 OUT OF SCOPE (V1)

- Multiplayer / shared leaderboard
- Backend API (all client-side)
- CMS for content management
- Real-time chat with developer
- Video content
- Internationalization (i18n)

---

## 1.8 CONTENT REQUIREMENTS

### Sections Required (mapped to rooms)
| Portfolio Section  | Game Room             | Content Needed from Developer              |
|--------------------|-----------------------|--------------------------------------------|
| Landing / Intro    | Title Screen          | Name, role, one-liner tagline              |
| About Me           | Hall of Origins       | Bio (3-4 sentences), personality traits    |
| Skills             | Crystal Cavern        | Skills list with honest % proficiency      |
| Projects (5)       | The Archive           | Name, stack, metric, live/github link      |
| Work Experience    | Experience Vault      | 2-3 roles with dates, company, achievements|
| Side Projects      | Code Forge            | 1-2 WIP projects with description          |
| Achievements       | The Treasury          | 5-7 real professional wins with numbers    |
| Contact            | Boss Chamber (unlock) | Email, GitHub, LinkedIn, availability      |

---

# ═══════════════════════════════════════════════════════════
# PART 2 — TECHNICAL ARCHITECTURE
# ═══════════════════════════════════════════════════════════

---

## 2.1 TECH STACK DECISION

### Framework: React 18 + Vite 5
**Why React?**
- Component-based architecture maps perfectly to the panel/room/NPC system
- React hooks (useState, useReducer, useEffect, useRef, useContext) replace manual DOM manipulation
- Framer Motion integrates natively
- Large ecosystem, easy to extend
- Demonstrates actual React skill to recruiters

**Why Vite?**
- Sub-second HMR during development
- Lightning fast production builds
- Native ESM, no webpack complexity
- Easy to configure

---

## 2.2 COMPLETE DEPENDENCY LIST

### Core Framework
```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1"
}
```

### Build Tool
```json
{
  "vite": "^5.4.0",
  "@vitejs/plugin-react": "^4.3.0"
}
```

### Animation & Motion
```json
{
  "framer-motion": "^11.3.0",
  "gsap": "^3.12.5",
  "@gsap/react": "^2.1.1"
}
```
- **Framer Motion** — UI transitions, panel animations, achievement popups, boss HP bar
- **GSAP** — Typewriter effect, particle control, scroll-based reveals, complex sequences

### Styling
```json
{
  "tailwindcss": "^3.4.10",
  "tailwind-merge": "^2.5.2",
  "clsx": "^2.1.1",
  "@tailwindcss/typography": "^0.5.15",
  "class-variance-authority": "^0.7.0"
}
```
- **Tailwind CSS** — utility-first, consistent spacing, dark theme
- **tailwind-merge** — safe dynamic class merging
- **clsx** — conditional className logic
- **CVA** — component variants (button types, line types, etc.)

### UI Components
```json
{
  "@radix-ui/react-tooltip": "^1.1.2",
  "@radix-ui/react-dialog": "^1.1.1",
  "@radix-ui/react-progress": "^1.1.0",
  "@radix-ui/react-scroll-area": "^1.1.0",
  "lucide-react": "^0.441.0"
}
```
- **Radix UI** — accessible, unstyled headless components
- **Lucide React** — icon set (sword, shield, map, etc.)

### State Management
```json
{
  "zustand": "^4.5.5",
  "immer": "^10.1.1"
}
```
- **Zustand** — lightweight global state (game state, player stats, room state)
- **Immer** — immutable state updates (with Zustand middleware)

### Utilities & Data
```json
{
  "zod": "^3.23.8",
  "date-fns": "^3.6.0",
  "uuid": "^10.0.0",
  "nanoid": "^5.0.7"
}
```
- **Zod** — runtime schema validation for save data, room definitions
- **date-fns** — time formatting for score card
- **uuid/nanoid** — unique IDs for items, achievements

### Persistence
```json
{
  "idb-keyval": "^6.2.1"
}
```
- **idb-keyval** — IndexedDB wrapper (better than localStorage — no size limit, async, structured data)

### Canvas & Particles
```json
{
  "@tsparticles/react": "^3.0.0",
  "@tsparticles/slim": "^3.5.0",
  "tsparticles": "^3.5.0"
}
```
- **tsParticles** — production-grade particle system for ember effect on title screen

### Audio
```json
{
  "tone": "^15.0.4"
}
```
- **Tone.js** — professional Web Audio API wrapper (synthesized sounds, scales, effects)

### Type Safety
```json
{
  "typescript": "^5.5.0",
  "@types/react": "^18.3.4",
  "@types/react-dom": "^18.3.0",
  "@types/uuid": "^10.0.0"
}
```

### Fonts
```json
{
  "@fontsource/cinzel": "^5.0.19",
  "@fontsource/crimson-pro": "^5.0.19",
  "@fontsource/jetbrains-mono": "^5.0.19"
}
```
- Self-hosted via @fontsource — no Google Fonts CDN dependency, faster load

### Analytics & Monitoring (optional but recommended)
```json
{
  "@vercel/analytics": "^1.3.1",
  "@vercel/speed-insights": "^1.0.12"
}
```

### Dev Dependencies
```json
{
  "eslint": "^9.9.0",
  "@eslint/js": "^9.9.0",
  "eslint-plugin-react-hooks": "^5.1.0",
  "eslint-plugin-react-refresh": "^0.4.9",
  "prettier": "^3.3.3",
  "prettier-plugin-tailwind": "^0.6.6",
  "vitest": "^2.0.5",
  "@testing-library/react": "^16.0.0",
  "@testing-library/jest-dom": "^6.4.8"
}
```

---

## 2.3 PROJECT STRUCTURE

```
rpg-portfolio/
├── public/
│   ├── favicon.ico
│   ├── og-image.png              ← Open Graph image for social sharing
│   └── robots.txt
│
├── src/
│   ├── main.tsx                  ← App entry point
│   ├── App.tsx                   ← Root component, route between title/game
│   ├── vite-env.d.ts
│   │
│   ├── assets/
│   │   └── fonts/                ← (empty — using @fontsource)
│   │
│   ├── components/
│   │   ├── ui/                   ← Reusable UI primitives
│   │   │   ├── Button.tsx
│   │   │   ├── StatBar.tsx
│   │   │   ├── ItemCard.tsx
│   │   │   ├── QuestItem.tsx
│   │   │   └── AchievementPopup.tsx
│   │   │
│   │   ├── layout/               ← Layout components
│   │   │   ├── GameLayout.tsx    ← 3-panel grid wrapper
│   │   │   ├── LeftPanel.tsx     ← Stats, inventory, quests
│   │   │   ├── CenterPanel.tsx   ← Game output + input
│   │   │   ├── RightPanel.tsx    ← Map, hints, achievements
│   │   │   ├── Header.tsx        ← Top bar
│   │   │   └── ActionBar.tsx     ← Bottom buttons
│   │   │
│   │   ├── screens/              ← Full-screen views
│   │   │   ├── TitleScreen.tsx   ← Boot/start screen
│   │   │   └── VictoryScreen.tsx ← Post-boss win screen
│   │   │
│   │   ├── game/                 ← Core game components
│   │   │   ├── GameOutput.tsx    ← Scrollable text output
│   │   │   ├── OutputLine.tsx    ← Single typed line component
│   │   │   ├── CommandInput.tsx  ← Input bar
│   │   │   ├── Minimap.tsx       ← 5x4 room map
│   │   │   ├── BossHpBar.tsx     ← Boss fight HP display
│   │   │   └── ScoreCard.tsx     ← End game summary
│   │   │
│   │   └── particles/
│   │       └── EmberParticles.tsx ← tsParticles ember config
│   │
│   ├── store/                    ← Zustand stores
│   │   ├── gameStore.ts          ← Main game state
│   │   ├── playerStore.ts        ← Player stats, inventory
│   │   ├── uiStore.ts            ← UI state (panels, modals)
│   │   └── index.ts              ← Store exports
│   │
│   ├── hooks/                    ← Custom React hooks
│   │   ├── useTypewriter.ts      ← Typewriter queue system
│   │   ├── useSounds.ts          ← Tone.js sound engine
│   │   ├── useSaveLoad.ts        ← IndexedDB persistence
│   │   ├── useGameTimer.ts       ← Session timer
│   │   ├── useKonami.ts          ← Konami code listener
│   │   └── useCommandParser.ts   ← Command routing logic
│   │
│   ├── data/                     ← Static game data
│   │   ├── rooms.ts              ← All 14 room definitions
│   │   ├── npcs.ts               ← All NPC definitions + dialogues
│   │   ├── items.ts              ← All item definitions + stats
│   │   ├── achievements.ts       ← All 15 achievement definitions
│   │   ├── boss.ts               ← Boss phases + attack patterns
│   │   └── commands.ts           ← Command registry
│   │
│   ├── types/                    ← TypeScript type definitions
│   │   ├── game.types.ts         ← Room, Item, NPC, Achievement types
│   │   ├── player.types.ts       ← Player state types
│   │   └── boss.types.ts         ← Boss/combat types
│   │
│   ├── lib/                      ← Pure utility functions
│   │   ├── combat.ts             ← Damage calculation, status effects
│   │   ├── xp.ts                 ← XP/level calculations
│   │   ├── saveLoad.ts           ← Save data serialization
│   │   └── cn.ts                 ← clsx + tailwind-merge helper
│   │
│   └── styles/
│       ├── globals.css           ← CSS variables, base reset
│       └── tailwind.css          ← Tailwind directives
│
├── tailwind.config.ts            ← Tailwind config with custom tokens
├── vite.config.ts                ← Vite config
├── tsconfig.json                 ← TypeScript config
├── tsconfig.node.json
├── .eslintrc.cjs
├── .prettierrc
├── index.html                    ← HTML shell
├── package.json
└── README.md
```

---

## 2.4 TYPESCRIPT TYPES

```typescript
// types/game.types.ts

export type RoomId =
  | 'entrance' | 'skills' | 'projects' | 'about'
  | 'experience' | 'crossroads' | 'arena' | 'secrets'
  | 'library' | 'forge' | 'armory' | 'treasury' | 'boss'

export type Direction = 'north' | 'south' | 'east' | 'west'

export type ItemType = 'weapon' | 'armor' | 'spell' | 'key' | 'consumable'

export type LineType =
  | 'room-title' | 'desc' | 'story' | 'npc' | 'npc-name'
  | 'cmd' | 'success' | 'error' | 'loot' | 'system'
  | 'combat-player' | 'combat-boss' | 'boss-speech'
  | 'separator' | 'gap' | 'ascii'

export interface Room {
  id: RoomId
  name: string
  npcId: string | null
  exits: Partial<Record<Direction, RoomId>>
  hint: string
  intro: (playerName: string) => string[]
  look: string[] | (() => string[])
  onFirstEnter?: () => void
  isHidden?: boolean
  isSecret?: boolean
}

export interface Item {
  id: string
  name: string
  icon: string
  type: ItemType
  stat: 'atk' | 'def' | 'int' | 'lck' | 'hp' | 'mp' | 'all' | null
  val: number
  desc: string
}

export interface NPC {
  id: string
  name: string
  color: string
  roomId: RoomId
  firstVisit: string
  revisit: string
  topics?: Record<string, string>
  phases?: Record<string, string>  // for boss
}

export interface Achievement {
  id: string
  icon: string
  name: string
  description: string
  devFact: string  // real fact about developer revealed on unlock
  hidden?: boolean
}

export interface OutputLine {
  id: string
  type: LineType
  text: string
  npcName?: string
  timestamp: number
}

export interface BossPhase {
  id: number
  name: string
  fullName: string
  hp: number
  screenTint: string
  attacks: BossAttack[]
  enterMsg: string
  defeatMsg: string
}

export interface BossAttack {
  name: string
  dmg: number
  msg: string
  effect?: 'poison' | 'distort' | 'double' | null
}

// types/player.types.ts

export interface PlayerStats {
  name: string
  level: number
  hp: number
  maxHp: number
  mp: number
  maxMp: number
  xp: number
  xpToNextLevel: number
  atk: number
  def: number
  int: number
  lck: number
}

export interface GameState {
  started: boolean
  currentRoom: RoomId
  visitedRooms: Set<RoomId>
  inventory: Item[]
  questsDone: Set<string>
  achievementsDone: Set<string>
  npcsTalked: Set<string>
  roomsLooked: Set<string>
  secretRoomsFound: number
  contactUnlocked: boolean
  bossDefeated: boolean
  timePlayed: number
  savedAt?: number
}

export interface CombatState {
  active: boolean
  bossHp: number
  bossMaxHp: number
  bossPhase: number
  bossCurrentPhaseHp: number
  debugCooldown: number
  poisonTurns: number
  isDefending: boolean
  phase4Unlocked: boolean
  miniBugsActive: boolean
  miniBugs: Array<{ name: string; hp: number; maxHp: number }>
}

// Save data schema (validated with Zod)
export interface SaveData {
  version: string  // "2.0"
  player: PlayerStats
  game: Omit<GameState, 'visitedRooms' | 'questsDone' | 'achievementsDone' | 'npcsTalked' | 'roomsLooked'> & {
    visitedRooms: RoomId[]
    questsDone: string[]
    achievementsDone: string[]
    npcsTalked: string[]
    roomsLooked: string[]
  }
  savedAt: number
}
```

---

## 2.5 ZUSTAND STORE DESIGN

```typescript
// store/gameStore.ts (structure overview)

interface GameStore {
  // State
  player: PlayerStats
  game: GameState
  combat: CombatState
  ui: UIState

  // Player actions
  setPlayerName: (name: string) => void
  addXP: (amount: number) => void
  levelUp: () => void
  healHP: (amount: number) => void
  takeDamage: (amount: number) => number  // returns actual damage taken
  spendMP: (amount: number) => boolean    // returns false if not enough MP

  // Game actions
  goRoom: (roomId: RoomId, silent?: boolean) => void
  addItem: (item: Item) => void
  removeItem: (itemId: string) => void
  completeQuest: (questId: string) => void
  unlockAchievement: (achievId: string) => void
  markNPCTalked: (npcId: string) => void
  markRoomLooked: (roomId: RoomId) => void

  // Combat actions
  startBoss: () => void
  handleBossAction: (action: CombatAction) => void
  damageBoss: (amount: number) => void
  bossDefeated: () => void

  // Save/Load
  saveGame: () => Promise<void>
  loadGame: () => Promise<boolean>
  resetGame: () => void
}
```

---

## 2.6 ROUTING & NAVIGATION

No React Router needed — single-page app with conditional rendering:

```
App.tsx
├── <TitleScreen />     ← shown when game.started === false
└── <GameLayout />      ← shown when game.started === true
    ├── <Header />
    ├── <LeftPanel />
    ├── <CenterPanel />  ← receives current room from store
    ├── <RightPanel />
    └── <ActionBar />
```

---

## 2.7 PERFORMANCE REQUIREMENTS

| Metric               | Target  | Strategy                                     |
|----------------------|---------|----------------------------------------------|
| First Contentful Paint| < 1.0s | Code splitting, @fontsource, Vite optimization|
| Largest Contentful Paint| < 1.5s| No external images, canvas for particles     |
| Total Blocking Time  | < 100ms | Defer non-critical JS, async audio init      |
| Cumulative Layout Shift| < 0.05| Static layout, no dynamic font loading       |
| Bundle Size (initial)| < 150KB gzipped | Tree shaking, lazy load game data   |
| Lighthouse Score     | > 95    | Semantic HTML, ARIA labels, meta tags        |
| Memory (idle)        | < 50MB  | Particle cleanup, audio node disposal        |

---

## 2.8 SEO & META TAGS

```html
<!-- index.html -->
<meta name="description" content="A Frontend Developer's portfolio — disguised as a playable RPG dungeon crawler. Explore 14 rooms, defeat the Boss Bug, unlock contact info.">
<meta property="og:title" content="Dev Dungeon — RPG Portfolio">
<meta property="og:description" content="Play a dungeon crawler to discover this developer's skills, projects, and experience. Defeat the boss to unlock contact info.">
<meta property="og:image" content="/og-image.png">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Dev Dungeon — RPG Portfolio">
<meta name="theme-color" content="#080810">
```

---

## 2.9 ACCESSIBILITY

- All buttons have `aria-label`
- Game output has `role="log"` and `aria-live="polite"`
- Color is never the only indicator (icons + text always paired)
- Keyboard-only navigation fully supported
- Focus management — input always focused in game mode
- Skip typewriter accessible via Space/Enter
- Reduced motion support: `@media (prefers-reduced-motion: reduce)` disables animations

---

## 2.10 DEPLOYMENT

### Primary: Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```

Config (`vercel.json`):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}
```

### Alternative: Netlify
```bash
npm run build
# drag-drop /dist folder to netlify.com
```

### Alternative: GitHub Pages
```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci && npm run build
      - uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

---

# ═══════════════════════════════════════════════════════════
# PART 3 — DESIGN SYSTEM
# ═══════════════════════════════════════════════════════════

---

## 3.1 DESIGN PHILOSOPHY

**Theme:** Dark Fantasy Cinematic — premium, atmospheric, intentional. Inspired by Hollow Knight's UI aesthetic. NOT retro pixel art — smooth, modern, dark luxury.

**Key principle:** The UI should feel like you're looking through a parchment-edged window into a dark world. Information is clear but the atmosphere is constant.

---

## 3.2 COLOR TOKENS (Tailwind Custom Config)

```typescript
// tailwind.config.ts
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Background layers
        void:         '#080810',   // page background
        deep:         '#0d0d1a',   // panel backgrounds
        stone:        '#141428',   // card backgrounds
        'stone-light':'#1e1e3a',   // hover states
        border:       '#2a2a4a',   // borders
        'border-dim': '#1a1a30',   // subtle borders

        // Text colors
        parchment:      '#e8d5a3', // primary text
        'parchment-dim':'#b8a573', // secondary text
        'parchment-ghost':'#6a5a33',// tertiary text

        // Accents
        gold:        '#c9a84c',
        'gold-bright':'#f0c060',
        'gold-dim':  '#7a6020',
        'gold-glow': 'rgba(201,168,76,0.15)',

        // Game state
        hp:           '#16a34a',
        'hp-warn':    '#ca8a04',
        'hp-danger':  '#dc2626',
        mp:           '#7c3aed',
        'mp-light':   '#a855f7',
        xp:           '#c9a84c',

        // Boss / Combat
        boss:        '#dc2626',
        'boss-dark': '#7f1d1d',
        magic:       '#7c3aed',
        poison:      '#16a34a',
        debug:       '#0ea5e9',

        // Feedback
        success:     '#22c55e',
        warning:     '#f59e0b',
        info:        '#38bdf8',
      },

      fontFamily: {
        display: ['Cinzel', 'serif'],
        body:    ['Crimson Pro', 'serif'],
        ui:      ['JetBrains Mono', 'monospace'],
      },

      fontSize: {
        'game-xs':  ['11px', { lineHeight: '1.4' }],
        'game-sm':  ['13px', { lineHeight: '1.6' }],
        'game-md':  ['16px', { lineHeight: '1.7' }],
        'game-lg':  ['18px', { lineHeight: '1.8' }],
        'game-xl':  ['22px', { lineHeight: '1.3' }],
        'game-2xl': ['32px', { lineHeight: '1.1' }],
      },

      animation: {
        'title-pulse':    'titlePulse 3s ease-in-out infinite',
        'map-pulse':      'mapPulse 2s ease-in-out infinite',
        'torch-flicker':  'torchFlicker 3s ease-in-out infinite alternate',
        'loot-glow':      'lootGlow 2s ease-in-out infinite',
        'boss-pulse':     'bossPulse 1s ease-in-out infinite',
        'fade-in':        'fadeIn 0.3s ease',
        'fade-up':        'fadeUp 0.4s ease',
        'slide-in-right': 'slideInRight 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'screen-shake':   'screenShake 0.35s ease',
      },

      keyframes: {
        titlePulse: {
          '0%, 100%': { textShadow: '0 0 40px rgba(201,168,76,0.4)' },
          '50%':      { textShadow: '0 0 80px rgba(201,168,76,0.8), 0 0 120px rgba(201,168,76,0.3)' },
        },
        mapPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201,168,76,0.4)' },
          '50%':      { boxShadow: '0 0 0 4px rgba(201,168,76,0)' },
        },
        torchFlicker: {
          '0%':   { boxShadow: 'inset 0 0 0 0 transparent' },
          '25%':  { boxShadow: 'inset 0 0 12px 0 rgba(201,168,76,0.06)' },
          '75%':  { boxShadow: 'inset 0 0 6px 0 rgba(201,168,76,0.03)' },
          '100%': { boxShadow: 'inset 0 0 8px 0 rgba(201,168,76,0.05)' },
        },
        lootGlow: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(201,168,76,0.3)' },
          '50%':      { boxShadow: '0 0 20px rgba(201,168,76,0.7)' },
        },
        bossPulse: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(220,38,38,0.5)' },
          '50%':      { boxShadow: '0 0 24px rgba(220,38,38,0.9)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          from: { transform: 'translateX(110%)' },
          to:   { transform: 'translateX(0)' },
        },
        screenShake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-5px)' },
          '40%': { transform: 'translateX(5px)' },
          '60%': { transform: 'translateX(-3px)' },
          '80%': { transform: 'translateX(3px)' },
        },
      },

      gridTemplateColumns: {
        'game-layout': '220px 1fr 200px',
      },

      gridTemplateRows: {
        'game-layout': '48px 1fr 52px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
```

---

## 3.3 TYPOGRAPHY RULES

| Use Case               | Font          | Size      | Weight | Color            |
|------------------------|---------------|-----------|--------|------------------|
| Game title / Logo      | Cinzel        | 48-64px   | 700    | gold             |
| Room names             | Cinzel        | 16px      | 600    | gold             |
| Boss name              | Cinzel        | 14px      | 700    | boss             |
| Level badge            | Cinzel        | 20px      | 700    | gold             |
| Victory text           | Cinzel        | 48px      | 700    | gold             |
| Story / Lore text      | Crimson Pro   | 18px      | 400    | parchment        |
| NPC dialogue           | Crimson Pro   | 17px      | 400 i  | parchment        |
| Room descriptions      | Crimson Pro   | 17px      | 300    | parchment        |
| UI labels              | JetBrains Mono| 9-10px    | 400    | parchment-ghost  |
| Stats / Numbers        | JetBrains Mono| 12-13px   | 500    | parchment        |
| Command input          | JetBrains Mono| 16px      | 400    | parchment        |
| System messages        | JetBrains Mono| 12px      | 400    | info             |
| Error messages         | JetBrains Mono| 13px      | 400    | boss             |
| Success messages       | JetBrains Mono| 13px      | 400    | success          |

---

## 3.4 COMPONENT PATTERNS

### Output Line Component
Each game text line is a typed `<OutputLine>` component:
```tsx
// Variants via CVA
const lineVariants = cva('leading-relaxed mb-0.5 px-0 py-px', {
  variants: {
    type: {
      'room-title':    'font-display text-gold text-game-xl font-semibold py-3 border-y border-border my-4',
      'desc':          'font-body text-parchment text-game-lg',
      'story':         'font-body text-info text-game-md italic',
      'npc':           'font-body text-parchment text-game-lg border-l-2 border-gold-dim pl-4 my-1',
      'npc-name':      'font-display text-gold text-game-sm tracking-widest mb-0',
      'cmd':           'font-ui text-gold-dim text-game-sm before:content-[">_"]',
      'success':       'font-ui text-success text-game-sm',
      'error':         'font-ui text-boss text-game-sm',
      'loot':          'font-ui text-gold text-game-sm border border-gold-dim bg-gold-glow px-3 py-1 my-1',
      'combat-player': 'font-ui text-success text-game-md',
      'combat-boss':   'font-ui text-boss text-game-md',
      'boss-speech':   'font-display text-boss text-game-sm border-l-4 border-boss bg-boss-dark/20 px-3 py-2 my-2',
      'system':        'font-ui text-mp text-xs italic',
      'separator':     'border-t border-border-dim my-2.5 h-px',
      'gap':           'h-2.5',
      'ascii':         'font-ui text-stone-light text-game-xs whitespace-pre opacity-70',
    },
  },
})
```

---

## 3.5 LAYOUT SPECIFICATION

```
┌─────────────────────────────────────────────────────┐
│ HEADER  48px — Logo | Room Name | Clock + Mute + Save │
├──────────────┬──────────────────────────┬────────────┤
│              │                          │            │
│  LEFT PANEL  │    CENTER PANEL          │  RIGHT     │
│  220px       │    flex-1                │  PANEL     │
│              │                          │  200px     │
│  - Avatar    │  - Scrollable output     │            │
│  - HP/MP/XP  │  - Typewriter text       │  - Minimap │
│  - ATK/DEF   │  - Room descriptions     │  - Hints   │
│  - INT/LCK   │  - NPC dialogue          │  - Achiev. │
│  - Inventory │  - Combat log            │  - Timer   │
│  - Quests    │                          │            │
│              │  ┌──────────────────────┐│            │
│              │  │ ❯ command input...   ││            │
│              │  └──────────────────────┘│            │
├──────────────┴──────────────────────────┴────────────┤
│ ACTION BAR 52px — LOOK | N | S | E | W | INV | HELP  │
└─────────────────────────────────────────────────────┘
```

Mobile (< 768px): Left + Right panels hidden, single column, touch-friendly buttons

---

# ═══════════════════════════════════════════════════════════
# PART 4 — GAME DESIGN DOCUMENT (GDD)
# ═══════════════════════════════════════════════════════════

---

## 4.1 DUNGEON MAP

```
ROW 0:  [SECR] [TRES] [BOSS] [AREN] [    ]
ROW 1:  [    ] [    ] [CROS] [    ] [    ]
ROW 2:  [FORG] [LIBR] [SKIL] [ABOT] [EXPE]
ROW 3:  [ARMO] [PROJ] [ENTR] [    ] [    ]
```

| Room ID      | Name                  | Type    | Exits (N/S/E/W)              |
|--------------|-----------------------|---------|------------------------------|
| `entrance`   | Entrance Hall         | Tutorial| N→skills                     |
| `skills`     | Crystal Cavern        | Skills  | N→crossroads S→entrance E→about W→projects |
| `projects`   | The Archive           | Projects| E→skills N→treasury          |
| `about`      | Hall of Origins       | About   | W→skills N→arena             |
| `experience` | Experience Vault      | Work    | S→about E→crossroads         |
| `crossroads` | The Crossroads        | Hub     | N→boss S→skills E→arena W→secrets (unlockable) |
| `arena`      | Trial Arena           | Hidden  | W→crossroads S→about         |
| `secrets`    | Chamber of Secrets    | Secret  | E→crossroads                 |
| `library`    | The Library           | Hidden  | E→skills (leads to forge)    |
| `forge`      | The Code Forge        | Secret  | E→library                    |
| `armory`     | The Armory            | Hidden  | E→skills                     |
| `treasury`   | The Treasury          | Hidden  | E→crossroads S→projects      |
| `boss`       | Boss Chamber          | BOSS    | S→crossroads (after defeat)  |

---

## 4.2 PLAYER SYSTEM

### Starting Stats
| Stat | Start | Max   | Growth/Level |
|------|-------|-------|--------------|
| HP   | 100   | 200   | +10 max      |
| MP   | 60    | 120   | +5 max       |
| XP   | 0     | 100   | Resets/level |
| ATK  | 10    | 50    | +2           |
| DEF  | 5     | 40    | +2           |
| INT  | 8     | 45    | +2           |
| LCK  | 5     | 30    | +1           |

### XP Sources
| Action              | XP Gained |
|---------------------|-----------|
| Enter new room      | +10       |
| LOOK in new room    | +5        |
| Talk to NPC (first) | +5        |
| Talk about topic    | +5        |
| Pick up item        | +15       |
| Complete quest      | +25       |
| Clear boss phase    | +30       |
| Defeat boss         | +100      |
| Find secret room    | +30       |

---

## 4.3 ALL 12 ITEMS

| ID               | Name               | Type       | Stat | Val | Drop Location   |
|------------------|--------------------|------------|------|-----|-----------------|
| rusty-sword      | Rusty Sword        | weapon     | atk  | +8  | Entrance Hall   |
| health-potion    | Health Potion      | consumable | hp   | +40 | Entrance (×2)   |
| react-crystal    | Crystal of React   | spell      | int  | +10 | Skills Cavern   |
| evidence-scroll  | Scroll of Evidence | key        | —    | —   | The Archive     |
| orb-knowledge    | Orb of Knowledge   | spell      | int  | +8  | Hall of Origins |
| letter-rec       | Letter of Rec      | key        | —    | —   | Experience Vault|
| battle-blade     | Battle-Worn Blade  | weapon     | atk  | +12 | Trial Arena     |
| secret-gem       | Secret Gem         | armor      | lck  | +15 | Chamber Secrets |
| tome-wisdom      | Tome of Wisdom     | spell      | int  | +6  | The Library     |
| forge-fragment   | Forge Fragment     | armor      | def  | +6  | Code Forge      |
| figma-shield     | Figma Shield       | armor      | def  | +15 | The Armory      |
| trophy-proof     | Trophy of Proof    | armor      | all  | +3  | The Treasury    |

---

## 4.4 ALL 15 ACHIEVEMENTS

| ID              | Name               | Trigger                            | Dev Fact Revealed                          |
|-----------------|--------------------|------------------------------------|--------------------------------------------|
| first-steps     | First Steps        | Enter any room                     | "This dungeon was built in one weekend."   |
| curious-mind    | Curious Mind       | Talk to 5 NPCs                     | "Dev Hero once debugged 4hrs: semicolon." |
| completionist   | Completionist      | Visit all 14 rooms                 | "Zero missed deadlines in 3 years."        |
| secret-hunter   | Secret Hunter      | Find all 3 secret rooms            | "1 hour daily learning. Always."           |
| speed-runner    | Speed Runner       | Beat boss in < 5 minutes           | "Fastest shipped project: 2 days."         |
| pacifist        | Pacifist           | Try to FLEE boss fight             | "Never runs from a bug. Only debug."       |
| debugger        | Debugger           | Use DEBUG move 3+ times            | "Preferred tool: Chrome DevTools + chai."  |
| collector       | Collector          | Collect all 12 items               | "Most-used shortcut: Cmd+Shift+P."         |
| lore-master     | Lore Master        | LOOK in every room                 | "Believes great UX = what you remove."     |
| social          | Social Butterfly   | Talk to all NPCs                   | "Mentored 3 junior devs, all mid-level."   |
| coffee          | Overcaffeinated    | Find coffee easter egg             | "4 cups of chai per session. Minimum."     |
| sudo            | sudo god           | Type 'sudo hire-me'                | "Available for hire. Response < 24hrs."    |
| konami          | Konami Warrior     | Enter Konami code                  | "First website: CS clan site (2012)."      |
| survivor        | Survivor           | Win boss with < 10 HP              | "Refactors code at 3am 'for fun'."         |
| legend          | Legend             | Unlock all other 14                | "Dev Hero is Available for Hire ✅"        |

---

## 4.5 BOSS FIGHT SPECIFICATION

### Phase Overview
| Phase | Name             | HP  | Screen Tint          | Special Mechanic        |
|-------|------------------|-----|----------------------|-------------------------|
| 1     | TypeError Spawn  | 60  | rgba(30,50,100,0.15) | None — intro phase      |
| 2     | Async Demon      | 55  | rgba(10,60,20,0.15)  | POISON (5 HP/turn × 3)  |
| 3     | CSS Chaos        | 50  | rgba(80,20,80,0.15)  | UI DISTORTION animation |
| 4*    | Scope Creep      | 35  | rgba(100,40,0,0.15)  | 3 mini-bugs spawn first |

*Phase 4 only unlocks if all 3 secret rooms visited before boss

### Player Combat Moves
| Move    | Damage           | Cost    | Notes                                    |
|---------|------------------|---------|------------------------------------------|
| ATTACK  | ATK + 5-15 rand  | None    | Always hits. 10% crit = 1.5× (LCK-based)|
| MAGIC   | INT + 15-25 rand | 15 MP   | 30% crit = 1.5×. Best raw damage         |
| DEBUG   | 30 true damage   | 2 turns | Cooldown. 2× in Phase 3. Best vs. boss  |
| DEFEND  | —                | —       | Halves next hit. Figma Shield stacks     |
| ITEM    | +40 HP (potion)  | 1 potion| Uses coffee (+10 HP) if no potion         |
| FLEE    | —                | —       | Fails → Pacifist achievement             |

---

## 4.6 ALL COMMANDS

| Command           | Action                                       | Available         |
|-------------------|----------------------------------------------|-------------------|
| GO N/S/E/W        | Move in direction                            | Always            |
| N/S/E/W           | Shorthand movement                           | Always            |
| LOOK              | Examine current room in detail               | Always            |
| EXAMINE [target]  | Examine specific object/wall                 | Always            |
| TALK              | Speak with room NPC                          | Always            |
| TALK [topic]      | Ask NPC about specific topic                 | When NPC present  |
| INVENTORY / INV   | List inventory items                         | Always            |
| STATS             | Show full character sheet                    | Always            |
| MAP               | Show dungeon map info                        | Always            |
| QUESTS            | Show quest log                               | Always            |
| ACHIEVEMENTS      | List all 15 achievements                     | Always            |
| SAVE              | Manual save to IndexedDB                     | Always            |
| LOAD              | Load last save                               | Always            |
| HELP              | Show all commands                            | Always            |
| SKIP              | Skip current typewriter animation            | During typing     |
| ATTACK            | Basic physical attack                        | Boss fight only   |
| MAGIC             | MP-cost magic attack                         | Boss fight only   |
| DEBUG             | True damage (2-turn cooldown)                | Boss fight only   |
| DEFEND            | Reduce next hit by 50%                       | Boss fight only   |
| ITEM              | Use healing item                             | Boss fight only   |
| FLEE              | Attempt to flee (always fails)               | Boss fight only   |
| REVIVE            | Restore HP/MP if defeated                    | After defeat      |
| NEOFETCH          | Show OS-style system info                    | Easter egg        |
| COFFEE / CHAI     | Find coffee easter egg                       | Easter egg        |
| FORGE             | Secret command in Library                    | Secret room       |
| sudo hire-me      | Bypass boss, show contact directly           | Easter egg        |
| ↑↑↓↓←→←→BA        | Konami code — activates secret theme         | Easter egg        |

---

# ═══════════════════════════════════════════════════════════
# PART 5 — PHASE-WISE AI IDE PROMPTS
# ═══════════════════════════════════════════════════════════

---

> **HOW TO USE THESE PROMPTS:**
> 1. Create project: `npm create vite@latest rpg-portfolio -- --template react-ts`
> 2. Open in Cursor / Windsurf / GitHub Copilot
> 3. Paste each phase prompt exactly — phase by phase
> 4. Test in browser after EACH phase before moving to next
> 5. Model: Claude Sonnet 4.5 or GPT-4o (both work great)
> 6. If output is cut off: type "continue from where you stopped"

---

## PHASE 1 PROMPT — PROJECT SETUP + DEPENDENCIES + TYPES

```
You are building "Dev Dungeon" — a Dark Fantasy RPG text adventure portfolio website.

Tech stack:
- React 18 + TypeScript + Vite 5
- Tailwind CSS v3 with custom tokens
- Framer Motion v11 for animations
- Zustand v4 for state management
- Tone.js for synthesized audio
- idb-keyval for IndexedDB persistence
- tsParticles for ember particle system
- @fontsource for self-hosted fonts
- Zod for runtime validation

DO ALL OF THESE IN THIS PHASE:

━━━ STEP 1: package.json ━━━
Create package.json with ALL of these exact dependencies:

dependencies:
  react: ^18.3.1
  react-dom: ^18.3.1
  framer-motion: ^11.3.0
  gsap: ^3.12.5
  @gsap/react: ^2.1.1
  tailwindcss: ^3.4.10
  tailwind-merge: ^2.5.2
  clsx: ^2.1.1
  class-variance-authority: ^0.7.0
  @radix-ui/react-tooltip: ^1.1.2
  @radix-ui/react-progress: ^1.1.0
  @radix-ui/react-scroll-area: ^1.1.0
  lucide-react: ^0.441.0
  zustand: ^4.5.5
  immer: ^10.1.1
  zod: ^3.23.8
  date-fns: ^3.6.0
  nanoid: ^5.0.7
  idb-keyval: ^6.2.1
  @tsparticles/react: ^3.0.0
  @tsparticles/slim: ^3.5.0
  tone: ^15.0.4
  @fontsource/cinzel: ^5.0.19
  @fontsource/crimson-pro: ^5.0.19
  @fontsource/jetbrains-mono: ^5.0.19
  @vercel/analytics: ^1.3.1

devDependencies:
  @vitejs/plugin-react: ^4.3.0
  @types/react: ^18.3.4
  @types/react-dom: ^18.3.0
  typescript: ^5.5.0
  eslint: ^9.9.0
  prettier: ^3.3.3
  prettier-plugin-tailwind: ^0.6.6
  autoprefixer: ^10.4.20
  postcss: ^8.4.45
  @tailwindcss/typography: ^0.5.15

━━━ STEP 2: vite.config.ts ━━━
Configure Vite with:
- @vitejs/plugin-react
- Path alias: "@" → "./src"
- Build optimization: manualChunks separating vendor, game-data, tone

━━━ STEP 3: tailwind.config.ts ━━━
Complete Tailwind config with ALL custom tokens:

Colors:
  void: '#080810'          deep: '#0d0d1a'          stone: '#141428'
  stone-light: '#1e1e3a'   border: '#2a2a4a'        border-dim: '#1a1a30'
  parchment: '#e8d5a3'     parchment-dim: '#b8a573' parchment-ghost: '#6a5a33'
  gold: '#c9a84c'          gold-bright: '#f0c060'   gold-dim: '#7a6020'
  hp: '#16a34a'            hp-warn: '#ca8a04'       hp-danger: '#dc2626'
  mp: '#7c3aed'            mp-light: '#a855f7'      xp: '#c9a84c'
  boss: '#dc2626'          boss-dark: '#7f1d1d'     magic: '#7c3aed'
  poison: '#16a34a'        debug: '#0ea5e9'
  success: '#22c55e'       warning: '#f59e0b'        info: '#38bdf8'

Font families:
  display: ['Cinzel', 'serif']
  body: ['Crimson Pro', 'serif']
  ui: ['JetBrains Mono', 'monospace']

Custom font sizes (game-xs through game-2xl as shown in design system).

Custom animations: title-pulse, map-pulse, torch-flicker, loot-glow,
boss-pulse, fade-in, fade-up, slide-in-right, screen-shake

Custom keyframes for all animations above.

Grid templates:
  game-layout columns: '220px 1fr 200px'
  game-layout rows: '48px 1fr 52px'

━━━ STEP 4: TypeScript types ━━━
Create src/types/game.types.ts with ALL of:
  - RoomId union type (13 room IDs)
  - Direction type
  - ItemType type
  - LineType type (all 14 line types)
  - Room interface
  - Item interface
  - NPC interface
  - Achievement interface
  - OutputLine interface
  - BossPhase interface
  - BossAttack interface
  - CombatAction type

Create src/types/player.types.ts with ALL of:
  - PlayerStats interface
  - GameState interface
  - CombatState interface
  - SaveData interface

Create src/types/index.ts exporting everything.

━━━ STEP 5: Zod schemas ━━━
Create src/lib/schemas.ts with Zod schemas for:
  - itemSchema
  - playerStatsSchema
  - gameStateSchema (with .transform() to convert arrays back to Sets)
  - saveDataSchema (with version check: z.literal("2.0"))

━━━ STEP 6: cn utility ━━━
Create src/lib/cn.ts:
  import { clsx, type ClassValue } from 'clsx'
  import { twMerge } from 'tailwind-merge'
  export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)) }

━━━ STEP 7: globals.css ━━━
Create src/styles/globals.css with:
  - @fontsource imports for all 3 fonts (all weights)
  - CSS reset (*, *::before, *::after box-sizing border-box)
  - body: bg-void, overflow-hidden, height 100vh
  - Custom scrollbar: 4px width, stone track, gold-dim thumb
  - ::selection: gold bg, deep text
  - body::after: scanline overlay (repeating-linear-gradient)
  - Custom scrollbar styles for .game-output class
  - Focus ring: outline none, box-shadow gold glow
  - All @keyframes matching tailwind.config.ts

━━━ STEP 8: index.html ━━━
Update index.html with:
  - lang="en"
  - All meta tags (description, og:title, og:description, og:image, twitter:card, theme-color)
  - title: "Dev Dungeon — Portfolio Adventure"
  - Preconnect hints removed (using self-hosted fonts now)
  - Root div with id="root"

━━━ STEP 9: main.tsx ━━━
Create src/main.tsx:
  - Import globals.css
  - Import React, ReactDOM
  - Import App
  - createRoot + render with StrictMode

━━━ STEP 10: App.tsx ━━━
Create src/App.tsx:
  - Import Analytics from @vercel/analytics/react
  - Import useGameStore from store (stub for now)
  - Show <div className="text-gold font-display text-4xl flex items-center justify-center h-screen">Phase 1 Complete — Dev Dungeon Foundation Ready</div>
  - Include <Analytics /> at bottom
  - No actual game yet — just verify everything compiles

OUTPUT: All files listed. Everything must compile with `npm run dev` showing the "Phase 1 Complete" screen.
```

---

## PHASE 2 PROMPT — ZUSTAND STORES + DATA LAYER

```
This is Phase 2. Project compiles from Phase 1.
Add the complete state management and all game data.

━━━ STEP 1: Game Data — src/data/items.ts ━━━
Export const ITEMS: Record<string, Item> with all 12 items:
  rusty-sword (weapon, atk+8), health-potion (consumable, hp+40),
  react-crystal (spell, int+10), evidence-scroll (key),
  orb-knowledge (spell, int+8), letter-rec (key),
  battle-blade (weapon, atk+12), secret-gem (armor, lck+15),
  tome-wisdom (spell, int+6 AND maxMp+20), forge-fragment (armor, def+6 AND atk+6),
  figma-shield (armor, def+15), trophy-proof (armor, all+3)

Each item: { id, name, icon (emoji), type, stat, val, desc }

━━━ STEP 2: Game Data — src/data/achievements.ts ━━━
Export const ACHIEVEMENTS: Achievement[] with all 15:
  [first-steps, curious-mind, completionist, secret-hunter, speed-runner,
   pacifist, debugger, collector, lore-master, social, coffee, sudo, konami,
   survivor, legend]

Each: { id, icon, name, description, devFact, hidden?: boolean }
The 'legend' achievement should have hidden: true

━━━ STEP 3: Game Data — src/data/boss.ts ━━━
Export BOSS_PHASES: Record<number, BossPhase> for phases 1-4.
Export MINI_BUGS: Array of {name, hp, maxHp, msg} (3 mini-bugs for phase 4).

Phase 1 (TypeError Spawn, 60hp): attacks NULL_STRIKE(10), UNDEFINED_SLASH(15), TYPE_MISMATCH(12)
Phase 2 (Async Demon, 55hp): attacks CALLBACK_HELL(12,poison), RACE_CONDITION(18), MEMORY_LEAK(8,poison), PROMISE_REJECTED(14,double)
Phase 3 (CSS Chaos, 50hp): SPECIFICITY_WAR(15), Z_INDEX_HELL(20), FLOAT_COLLAPSE(12,distort), BOX_MODEL_BREAK(16)
Phase 4 (Scope Creep, 35hp, SECRET): FEATURE_CREEP(18), MOVING_GOALPOST(22), DEADLINE_RUSH(15)

Include full enterMsg and defeatMsg strings for each phase (make them funny and developer-themed).

━━━ STEP 4: Game Data — src/data/npcs.ts ━━━
Export const NPCS: Record<string, NPC> with all 13 NPCs:
  old-dev, react-wizard, archivist, sage, chronicler, oracle,
  veteran, shadow-self, ghost-dev, forge-master, merchant, treasurer, great-bug

Each NPC must have:
  id, name, color (tailwind color value or hex), roomId, firstVisit (full text, 2-3 sentences),
  revisit (different text), topics?: Record<string, string> (3-5 topics per NPC with full answers)

The great-bug NPC has phases: { phase1, phase2, phase3, phase4, defeated } instead of topics.

Write ALL dialogue in character. NPCs should be witty, self-aware that they're in a game,
and reveal real information about the developer wrapped in RPG flavor.

━━━ STEP 5: Game Data — src/data/rooms.ts ━━━
Export const ROOMS: Record<RoomId, Room> with all 13 rooms.

Each room must have:
  id, name, npcId, exits, hint, isHidden, isSecret,
  intro: (playerName: string) => string[]  (2-3 atmospheric sentences, mentions playerName),
  look: string[] (detailed examination — 15-25 lines with real portfolio content),
  onFirstEnter?: () => void  (stub — actual logic wired in Phase 3)

For skills room look: include full skill bars as ASCII art (JS96, React94, CSS93, Next90, TS88, GSAP85, Three74, Figma91)
For projects room look: include all 5 project scrolls with PLACEHOLDER data clearly marked
For about room look: include personality stats as RPG attributes
For experience room look: include 3 job drawer entries with PLACEHOLDER data
For treasury room look: include achievement list and metrics with PLACEHOLDER data

Clearly mark ALL placeholder content with [REPLACE: description]

━━━ STEP 6: Game Data — src/data/commands.ts ━━━
Export COMMAND_REGISTRY: Record<string, { description: string, usage: string, category: string }>
for all commands listed in the GDD. Used to generate the HELP output dynamically.

━━━ STEP 7: Zustand — src/store/playerStore.ts ━━━
Create playerStore with Zustand + Immer middleware:

State:
  stats: PlayerStats (initial: hp:100, maxHp:100, mp:60, maxMp:60, xp:0, xpToNextLevel:100,
  level:1, atk:10, def:5, int:8, lck:5, name:'Adventurer')

Actions:
  setName(name: string)
  addXP(amount: number) — handles level up chain
  levelUp() — increments level, boosts stats, resets XP
  healHP(amount: number) — capped at maxHp
  takeDamage(amount: number): number — applies DEF reduction, returns actual damage
  spendMP(amount: number): boolean — returns false if insufficient
  restoreMP(amount: number) — capped at maxMp
  applyItemStat(item: Item) — applies stat bonuses from item
  fullRestore() — sets HP and MP to max (for REVIVE)
  reset() — back to starting values

━━━ STEP 8: Zustand — src/store/gameStore.ts ━━━
Create gameStore with Zustand + Immer + persist middleware (using idb-keyval as storage):

State:
  started: boolean (false)
  currentRoom: RoomId ('entrance')
  visitedRooms: Set<RoomId>
  inventory: Item[]
  questsDone: Set<string>
  achievementsDone: Set<string>
  npcsTalked: Set<string>
  roomsLooked: Set<string>
  secretRoomsFound: number (0)
  contactUnlocked: boolean (false)
  bossDefeated: boolean (false)
  timePlayed: number (0)
  arenaBonus: boolean (false)
  arenaExamined: Set<string>
  coffeeFound: boolean (false)

Actions:
  startGame(playerName: string) — sets started:true, sets player name
  goRoom(roomId: RoomId, silent?: boolean) — updates currentRoom, adds to visited, triggers callbacks
  addItem(item: Item)
  removeItem(itemId: string)
  completeQuest(questId: string)
  unlockAchievement(achievId: string) — adds to done, triggers popup via uiStore
  markNPCTalked(npcId: string)
  markRoomLooked(roomId: RoomId)
  incrementSecretRooms()
  unlockContact()
  defeatedBoss()
  reset() — clears all game state

Persist config:
  name: 'rpg-portfolio-v2'
  storage: createJSONStorage using idb-keyval get/set/remove
  version: 2
  partialize: saves everything except 'started'
  onRehydrateStorage: restore Sets from arrays after hydration

━━━ STEP 9: Zustand — src/store/combatStore.ts ━━━
Create combatStore (NOT persisted — resets on page load):

State:
  active: boolean
  bossHp: number (200)
  bossMaxHp: number (200)
  bossPhase: 1|2|3|4
  bossCurrentPhaseHp: number (60)
  debugCooldown: number (0)
  poisonTurns: number (0)
  isDefending: boolean
  phase4Unlocked: boolean
  miniBugsActive: boolean
  miniBugs: Array<{name,hp,maxHp,msg}>
  lastPlayerAction: string | null
  turnCount: number

Actions:
  startBoss(secretsFound: number)
  damageBoss(amount: number): { phaseCleared: boolean, nextPhase: number | null }
  bossAttack(): { attack: BossAttack, actualDamage: number, effects: string[] }
  applyDefend()
  applyPoison(): number  (returns damage dealt)
  decrementDebugCooldown()
  clearCombat()
  activateMiniBugs()
  damageMiniBug(index: number, amount: number): boolean (returns true if killed)

━━━ STEP 10: Zustand — src/store/uiStore.ts ━━━
Create uiStore:

State:
  output: OutputLine[]  (the game text)
  isTyping: boolean
  typewriterQueue: Array<{type, text, speed, npcName, id}>
  skipRequested: boolean
  achievementPopup: Achievement | null
  bossHpVisible: boolean
  combatActionsVisible: boolean
  secretThemeActive: boolean
  muted: boolean

Actions:
  addOutputLine(line: OutputLine)
  queueText(type: LineType, text: string, options?: {speed?: number, npcName?: string})
  setTyping(val: boolean)
  requestSkip()
  clearSkip()
  showAchievementPopup(ach: Achievement)
  hideAchievementPopup()
  showBossHp()
  hideBossHp()
  toggleMute()
  activateSecretTheme()
  clearOutput()

━━━ STEP 11: src/store/index.ts ━━━
Export all 4 stores. Export a convenience hook:
  export const useGame = () => ({
    player: usePlayerStore(),
    game: useGameStore(),
    combat: useCombatStore(),
    ui: useUIStore(),
  })

━━━ STEP 12: Update App.tsx ━━━
Import useGameStore. Conditionally render:
  - if !game.started: <div>Phase 2 Complete — Stores Ready</div>
  - if game.started: <div>Game would render here</div>
Add a test button: "Test Store" that calls gameStore.startGame("TestPlayer")
and logs state to console to verify everything works.

OUTPUT: All stores and data files. `npm run dev` must work, console.log of store must show correct initial state. No TypeScript errors.
```

---

## PHASE 3 PROMPT — LAYOUT COMPONENTS + UI SHELL

```
This is Phase 3. Stores and data exist from Phase 2.
Build the complete visual layout — all panels, header, action bar.
No game logic yet — just the UI shell with live store data.

━━━ STEP 1: src/lib/cn.ts (already exists, keep it) ━━━

━━━ STEP 2: EmberParticles component ━━━
Create src/components/particles/EmberParticles.tsx using @tsparticles/react + @tsparticles/slim:

Config object for tsParticles:
  background: { color: { value: 'transparent' }}
  particles:
    number: { value: 45 }
    color: { value: ['#ff8c42', '#ffb347', '#c9a84c', '#ff6b35'] }
    opacity: { value: { min: 0.1, max: 0.5 }, animation: { enable: true, speed: 0.5 } }
    size: { value: { min: 0.5, max: 2.2 } }
    move:
      enable: true
      direction: 'top'
      speed: { min: 0.3, max: 0.8 }
      random: true
      outModes: { default: 'out', top: 'destroy', bottom: 'spawn' }
    shape: { type: 'circle' }
  detectRetina: true
  fullScreen: { enable: true, zIndex: -1 }
  interactivity: { events: { onHover: { enable: true, mode: 'repulse' }, resize: true } }

Component: async init with loadSlim, use <Particles> component.
Position: fixed, inset-0, pointer-events-none, z-0.

━━━ STEP 3: Title Screen ━━━
Create src/components/screens/TitleScreen.tsx:

Layout: full screen, flex column, items-center, justify-center, bg-void, z-10, relative

Sections (top to bottom):
  1. Logo: "DEV DUNGEON" in font-display text-5xl md:text-7xl font-bold text-gold
     with animate-title-pulse and letterSpacing '0.12em'
     Framer Motion: initial {opacity:0, y:-20} animate {opacity:1, y:0} transition {duration:0.8}

  2. Subtitle: "A Portfolio Adventure" in font-ui text-xs tracking-[0.4em] text-parchment-dim uppercase
     Framer Motion: delay 0.3s

  3. Lore text box: 480px max-width, font-body text-parchment-dim text-lg italic text-center
     Use a TypewriterText component (see below) with text:
     "In the realm of Frontend, where bugs roam free and deadlines loom eternal...
      one developer dared to build something different."
     Framer Motion: delay 0.6s

  4. Name input section: flex flex-col items-center gap-2 mt-4
     Label: "What is your name, adventurer?" font-ui text-xs text-parchment-ghost tracking-widest uppercase
     Input: bg-gold/5 border border-gold-dim text-parchment font-display text-xl
             px-6 py-3 text-center tracking-wide w-72 outline-none
             focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all
             placeholder="Enter your name..."  maxLength={20}
     Framer Motion: delay 0.9s

  5. Buttons row: flex gap-4 mt-2
     "⚔ NEW GAME" button: bg-gold/10 border border-gold text-gold font-display text-sm
                            px-8 py-3 tracking-widest hover:bg-gold/20 transition-all
                            animate-title-pulse (subtle)
     "▶ CONTINUE" button: same style but dimmer — only show if hasSave (check idb-keyval)
     Framer Motion: delay 1.2s

  6. Tips row: font-ui text-xs text-parchment-ghost text-center
     "Type commands or click buttons · Press SPACE to skip text · HELP for all commands"
     Framer Motion: delay 1.5s

Behavior:
  - On New Game: validate name (trim, default "Adventurer"), call gameStore.startGame(name)
  - On Continue: load from IndexedDB, call gameStore.startGame with loaded name
  - Enter key on input submits New Game
  - hasSave: useState, check idb-keyval on mount

━━━ STEP 4: TypewriterText component ━━━
Create src/components/ui/TypewriterText.tsx:
Props: { text: string, speed?: number, onComplete?: () => void, className?: string }
Uses useEffect + setInterval to type char by char.
Exposes skip functionality via a keydown listener (Space → instantly fill).
Shows blinking cursor at end while typing.

━━━ STEP 5: Header ━━━
Create src/components/layout/Header.tsx:

Layout: grid-cols-3, h-12, bg-deep, border-b border-border, px-5, items-center

Left: "⚔ DEV DUNGEON" font-display text-sm font-bold text-gold tracking-widest

Center: currentRoom name from gameStore — font-display text-xs text-parchment-dim tracking-wider
        wrapped in: border border-border bg-white/[0.02] px-4 py-1

Right: flex items-center gap-3
  - Live clock (useGameTimer hook): font-ui text-xs text-parchment-ghost (updates every minute)
  - Mute button: icon changes between Volume2/VolumeX from lucide-react
                 onClick: uiStore.toggleMute()
  - Save indicator: small dot, green when saved, amber when unsaved
                    with Tooltip from @radix-ui/react-tooltip showing "Saved" / "Unsaved"

━━━ STEP 6: StatBar component ━━━
Create src/components/ui/StatBar.tsx:
Props: { label: string, current: number, max: number, color: 'hp'|'mp'|'xp', className?: string }

Layout: flex items-center gap-1.5 mb-1.5
Label: font-ui text-[10px] w-6 flex-shrink-0 (color based on type: red/purple/gold)
Track: flex-1 h-2 bg-black/50 border border-border overflow-hidden
Fill: h-full transition-all duration-500 (animated with Framer Motion layoutId)
      HP: color changes based on % (success → warning → boss)
      MP: always mp color
      XP: always xp color
Value: font-ui text-[10px] text-parchment-dim w-14 text-right flex-shrink-0

Use @radix-ui/react-progress under the hood for accessibility.

━━━ STEP 7: Left Panel ━━━
Create src/components/layout/LeftPanel.tsx:

Container: bg-deep border-r border-border overflow-y-auto p-3
           flex flex-col gap-2 animate-torch-flicker
           [&::-webkit-scrollbar]:w-1 etc.

Section wrapper component <PanelSection>: border border-border p-2.5 bg-white/[0.015]

Sections (top to bottom):

1. Player Card:
   Avatar circle: w-13 h-13 rounded-full bg-gradient-to-br from-gold-dim to-gold
                  flex items-center justify-center font-display text-deep font-bold
                  Text: first 2 chars of playerName uppercased
   Name: font-display text-sm text-gold text-center
   Title: font-ui text-[9px] text-parchment-ghost text-center tracking-wider uppercase
   Level badge: flex justify-center gap-1 mt-1.5
     "LVL" font-ui text-[9px] text-parchment-ghost
     number: font-display text-xl text-gold font-bold (Framer Motion: animates on level up)

2. Vitals:
   <StatBar> for HP, MP, XP

3. Attributes (2×2 grid):
   Each stat cell: bg-stone border border-border-dim p-1.5 flex items-center gap-1.5
   Icon (lucide: Swords/Shield/Sparkles/Clover): text-xs w-3 h-3
   Name: font-ui text-[9px] text-parchment-ghost flex-1
   Value: font-ui text-[13px] text-parchment font-medium

4. Inventory:
   Section label + max-h-36 overflow-y-auto
   Each item: font-ui text-[11px] py-1.5 px-2 border border-border-dim mb-0.5
              Color by type: weapon=orange, armor=blue, spell=purple, key=gold, consumable=green
              Tooltip (@radix-ui) showing item description on hover
   Empty state: italic text-parchment-ghost text-[11px]

5. Quest Log:
   5 quest items, each: flex items-start gap-2 py-1 border-b border-border-dim
   Check: font-ui text-[11px] — '○' muted / '✓' green when done
   Name: font-ui text-[10px] — dim / parchment-dim when done, line-through
   Framer Motion: check mark animates in when quest completes

━━━ STEP 8: Right Panel ━━━
Create src/components/layout/RightPanel.tsx:

Container: bg-deep border-l border-border overflow-y-auto p-3 flex flex-col gap-2

Sections:

1. Minimap:
   grid 5 cols × 4 rows, gap-0.5, w-fit mx-auto
   Each cell: 34×34px, border border-border-dim flex items-center justify-center text-xs
   States:
     wall: bg-void border-transparent opacity-30
     unknown: bg-white/[0.02] text-parchment-ghost → '·'
     visited: bg-gold/5 border-border text-parchment-ghost → room icon emoji
     current: bg-gold/15 border-gold text-gold animate-map-pulse → '◈'
     boss: bg-boss/10 border-boss/40 text-boss → '☠'
   Tooltip on each visited cell showing room name

2. Hint box:
   font-ui text-[11px] text-parchment-dim leading-relaxed
   Updates when room changes (Framer Motion key-based re-render for fade)

3. Achievements counter:
   Flex row: large number font-display text-gold / "/15" text-parchment-ghost
   Latest achievement: text-[11px] font-ui text-parchment-ghost italic

4. Timer:
   font-ui text-sm text-parchment-dim (mm:ss format, counts up)

━━━ STEP 9: Action Bar ━━━
Create src/components/layout/ActionBar.tsx:

Container: bg-deep border-t border-border h-[52px] flex items-center px-4 gap-1.5 overflow-hidden

Button style (CVA variants):
  base: font-ui text-[10px] px-2.5 py-1.5 border transition-all active:scale-95 whitespace-nowrap
  default: border-border text-parchment-dim hover:bg-stone hover:text-parchment
  gold: border-gold-dim text-gold hover:bg-gold/10
  combat: hidden by default, shown during boss fight
    attack: border-boss/40 text-boss hover:bg-boss/10
    magic: border-mp/40 text-mp-light hover:bg-mp/10
    debug: border-debug/40 text-debug hover:bg-debug/10
    defend: border-info/40 text-info hover:bg-info/10
    item: border-success/40 text-success hover:bg-success/10

Button groups:
  Movement: 👁 LOOK | ⬆ N | ⬇ S | ➡ E | ⬅ W
  Info: 🎒 INV | 📊 STATS | ❓ HELP
  Combat (conditional): ⚔ ATTACK | ✨ MAGIC | 🐛 DEBUG | 🛡 DEFEND | 🧪 ITEM
  Always right: 💬 TALK

Framer Motion: combat buttons animate in/out with AnimatePresence when boss fight starts/ends

━━━ STEP 10: BossHpBar component ━━━
Create src/components/game/BossHpBar.tsx:
Shown fixed below header during boss fight (Framer Motion slide down from top).
Shows: Boss name (Cinzel font, boss color), HP value, animated progress bar,
two phase markers at 33% and 66%, current phase name.
Boss bar pulses (animate-boss-pulse) when HP is low.

━━━ STEP 11: AchievementPopup component ━━━
Create src/components/ui/AchievementPopup.tsx:
Fixed position: top-4 right-4, z-50
Framer Motion: AnimatePresence, x: 120% → 0 → 120%, auto-dismiss after 3.5s
Content: icon (large) + "Achievement Unlocked!" label + name + devFact
Background: bg-stone border border-gold-dim, min-w-[260px]

━━━ STEP 12: GameLayout ━━━
Create src/components/layout/GameLayout.tsx:
grid grid-cols-game-layout grid-rows-game-layout h-screen w-screen overflow-hidden

Children:
  <Header /> (col-span-3)
  <LeftPanel />
  <CenterPanel /> (placeholder for Phase 4)
  <RightPanel />
  <BossHpBar /> (overlay, AnimatePresence controlled)
  <AchievementPopup /> (overlay, AnimatePresence controlled)
  <ActionBar /> (col-span-3)

Mobile: @screen md: apply grid. Below md: single column, hide left+right panels.

━━━ STEP 13: Update App.tsx ━━━
Import all components.
Conditional render: !game.started → <TitleScreen />, game.started → <GameLayout />
Include <EmberParticles /> always (both screens).

OUTPUT: Full visual layout renders. Title screen animates. After clicking New Game, GameLayout shows with all panels populated from stores. No TypeScript errors. `npm run dev` shows beautiful UI.
```

---

## PHASE 4 PROMPT — GAME ENGINE: TYPEWRITER + SOUND + COMMAND PARSER

```
This is Phase 4. Visual layout is complete from Phase 3.
Build the core game engine that makes the game actually playable.

━━━ STEP 1: useTypewriter hook ━━━
Create src/hooks/useTypewriter.ts:

This hook manages a queue of text lines and types them character by character.
It reads from and writes to uiStore.

Queue item type: { id: string, type: LineType, text: string, speed: number, npcName?: string, onComplete?: () => void }

Logic:
  - Watch uiStore.typewriterQueue with useEffect
  - When queue has items and !isTyping: dequeue first item, start typing
  - setTyping(true), create OutputLine, append to output
  - Character loop: useRef for interval/timeout
  - Each char: append to current line, scroll output div to bottom
  - Instant types (separator/gap/cmd/success/error/loot/system): fill immediately
  - Dramatic types (room-title/boss-speech): 45ms/char
  - NPC types: 28ms/char, prepend npc-name line first
  - Normal types: 22ms/char
  - skipRequested check: fill instantly, clear skip flag
  - On complete: setTyping(false), process next from queue
  - Return: { print, printInstant, clearOutput } functions

print(type, text, options) — adds to queue via uiStore.queueText
printInstant(type, text) — bypasses queue, adds directly to output

Scroll behavior: after each character, call:
  const el = document.getElementById('game-output')
  if (el) el.scrollTop = el.scrollHeight

━━━ STEP 2: useSounds hook ━━━
Create src/hooks/useSounds.ts:

Uses Tone.js (import * as Tone from 'tone').
IMPORTANT: AudioContext must be started after user gesture.

Initialize Tone.start() on first user interaction (add global listener once).

Create these synthesized sounds using Tone.js:

typewriterTick:
  const synth = new Tone.Synth({ oscillator: { type: 'sine' }, envelope: { attack: 0.001, decay: 0.02, sustain: 0, release: 0.01 } }).toDestination()
  synth.volume.value = -28
  playTick() → synth.triggerAttackRelease(900, '32n')

itemPickup:
  Tone.Transport + Tone.Part with notes [C5, E5, G5] at [0, 0.08, 0.16] seconds
  Each note: Tone.Synth sine, short duration

levelUp:
  5-note ascending scale [C4, D4, E4, G4, C5] at 120ms intervals
  Higher volume, longer sustain

damage:
  Tone.NoiseSynth + filter for harsh buzz effect
  Or: Tone.Synth sawtooth at 100hz, 200ms

bossHit:
  Tone.MetalSynth for metallic thud

achievement:
  3-note sparkle: G5, B5, D6 at 60ms intervals, sine, bright

victory:
  Full ascending scale C4-C5 (8 notes) with reverb
  Add Tone.Reverb effect for grandeur

error:
  Tone.Synth square wave, short buzz at 220hz

magic:
  4-note ascending + Tone.Chorus effect

heal:
  3-note ascending arpeggio, soft sine

Return from hook: { playSound: (name: SoundName) => void }
SoundName type: 'tick' | 'pickup' | 'levelUp' | 'damage' | 'bossHit' | 'achievement' | 'victory' | 'error' | 'magic' | 'heal'
Respect uiStore.muted — return early if muted.

━━━ STEP 3: useSaveLoad hook ━━━
Create src/hooks/useSaveLoad.ts using idb-keyval:

import { get, set, del } from 'idb-keyval'

SAVE_KEY = 'rpg-portfolio-v2'

saveGame(): async function
  Serialize all store state to SaveData object
  Validate with Zod saveDataSchema
  Store with idb-keyval set(SAVE_KEY, serialized)
  Return: { success: boolean, error?: string }

loadGame(): async function
  Get from idb-keyval
  Parse JSON, validate with Zod
  Restore all stores (handle Set reconstruction from arrays)
  Return: { success: boolean, data?: SaveData, error?: string }

hasSave(): async → boolean
  Return !!await get(SAVE_KEY)

clearSave(): async
  await del(SAVE_KEY)

Auto-save: export useAutoSave() hook that:
  - Watches gameStore.currentRoom
  - On change: debounced saveGame (300ms debounce)
  - Shows/hides save indicator in header

━━━ STEP 4: useGameTimer hook ━━━
Create src/hooks/useGameTimer.ts:

On mount (game started): start interval every second
Increment gameStore.timePlayed every second
Format: MM:SS string → expose as formattedTime
Also expose: timePlayed (number in seconds)
Cleanup interval on unmount

━━━ STEP 5: useKonami hook ━━━
Create src/hooks/useKonami.ts:

SEQUENCE = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']
Track index with useRef.
document.addEventListener('keydown', handler)
On full match: callback(). Reset index.
Cleanup on unmount.

Usage in App.tsx:
  useKonami(() => { uiStore.activateSecretTheme(); gameStore.unlockAchievement('konami') })

━━━ STEP 6: Command Parser ━━━
Create src/hooks/useCommandParser.ts:

This is the brain of the game. Returns: { processCommand: (raw: string) => void }

processCommand(raw: string):
  1. Trim, validate not empty
  2. Add to cmdHistory
  3. Echo via print('cmd', raw)
  4. Convert to lowercase: const cmd = raw.toLowerCase().trim()

  5. BOSS FIGHT ROUTING: if combatStore.active, route to handleBossAction(cmd)

  6. MOVEMENT ROUTING:
    const moveAliases: Record<string, Direction> = {
      'go north':'north', 'north':'north', 'n':'north',
      'go south':'south', 'south':'south', 's':'south',
      'go east':'east',   'east':'east',   'e':'east',
      'go west':'west',   'west':'west',   'w':'west',
    }
    if moveAliases[cmd]: handleMove(moveAliases[cmd]); return

  7. SPECIAL COMMAND ROUTING:
    'look': cmdLook()
    'examine': cmdLook()  
    'examine ' + target: handleExamine(target)
    'talk': handleTalk(null)
    'talk ' + topic: handleTalk(topic)
    'inventory' | 'inv': cmdInventory()
    'stats': cmdStats()
    'map': cmdMap()
    'quests': cmdQuests()
    'achievements': cmdAchievements()
    'save': savegame + print success
    'load': loadgame + goRoom
    'help': cmdHelp()
    'skip': uiStore.requestSkip()
    'revive': cmdRevive()
    'neofetch': cmdNeofetch()
    'coffee' | 'drink coffee' | 'chai': handleCoffeeEaster()
    'forge': handleForgeCommand()
    'sudo hire-me': cmdSudoHire()

  8. UNKNOWN: print('error', `Unknown command: "${raw}". Type HELP for commands.`)
     playSound('error')

Implement ALL command handler functions in this file:

handleMove(dir): check ROOMS[currentRoom].exits[dir] — move or error
cmdLook(): get room.look, print lines, add XP+5 if first time, mark roomsLooked
handleTalk(topic?): get NPC from room, print name+dialogue, handle topics, update npcsTalked
cmdInventory(): list inventory items with types
cmdStats(): formatted character sheet
cmdMap(): print room connection info
cmdQuests(): list with done/pending status
cmdAchievements(): list all 15 with unlocked status
cmdHelp(): formatted command list by category
cmdRevive(): restore HP/MP, resume combat if boss alive
cmdNeofetch(): OS-style printout
handleCoffeeEaster(): heal, achievement, mark coffeeFound
handleForgeCommand(): if in library, navigate to forge
cmdSudoHire(): reveal contact, achievement
handleExamine(target): check room-specific examine targets

━━━ STEP 7: CenterPanel with CommandInput ━━━
Create src/components/layout/CenterPanel.tsx:

Container: flex flex-col h-full bg-void overflow-hidden

Top: GameOutput component (flex-1, overflow-y-auto, id="game-output")

Bottom: CommandInput (flex-shrink-0)
  border-t border-border bg-deep px-5 py-3 flex items-center gap-2.5
  Prompt: "❯" text-gold font-ui text-lg
  Input: flex-1 bg-transparent border-none outline-none font-ui text-base text-parchment caret-gold
         placeholder="type a command..." spellCheck={false} autoComplete="off"
  
  useRef for input focus — always focused when game is active
  onClick on CenterPanel: focus input

━━━ STEP 8: GameOutput component ━━━
Create src/components/game/GameOutput.tsx:

id="game-output"
className: flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-0.5
Uses @radix-ui/react-scroll-area for custom scrollbar

Maps uiStore.output to <OutputLine key={line.id} line={line} />

━━━ STEP 9: OutputLine component ━━━
Create src/components/game/OutputLine.tsx:
Uses CVA lineVariants (defined in Phase 3 design system).
Framer Motion: initial {opacity:0} animate {opacity:1} transition {duration:0.1}
For 'loot' type: animate-loot-glow
For 'boss-speech' type: text-shadow animation
For 'separator': just a horizontal rule
For 'gap': just a spacer div

━━━ STEP 10: Wire everything in App.tsx ━━━
Import and use: useTypewriter, useSounds, useSaveLoad, useGameTimer, useKonami, useCommandParser

The GameLayout receives: { processCommand } from useCommandParser
The ActionBar buttons call: processCommand(buttonCmd)
The CommandInput calls: processCommand(inputValue) on Enter

Auto-save with useAutoSave.
Secret theme: apply CSS variables to :root when secretThemeActive.

━━━ STEP 11: goRoom implementation ━━━
In gameStore.goRoom action, trigger these side effects via the command parser context:
  - Mark room visited
  - Add XP (+10 first visit)
  - Update header room name
  - Run room.onFirstEnter() if first visit
  - Print room intro + exits
  - Auto-save

The actual printing happens through the typewriter system.
Create a GameController component that listens to currentRoom changes and prints room content.

OUTPUT: Complete playable game loop. Typing commands works. Moving between rooms works. Typewriter types text. Sound plays. Save/load works. All 13 rooms navigable. No TypeScript errors.
```

---

## PHASE 5 PROMPT — BOSS FIGHT + VICTORY + ITEM SYSTEM

```
This is Phase 5. Core game loop works from Phase 4.
Build the complete boss fight, victory sequence, and item interactions.

━━━ STEP 1: Boss Fight Initialization ━━━
In goRoom('boss') first visit trigger:

1. Print dramatic intro sequence:
   - clearOutput for boss chamber
   - Print room title
   - Print ASCII art skull/warning
   - Print boss name in Cinzel gold, large
   - Boss Phase 1 enterMsg via boss-speech type (45ms speed)
   - Print combat instructions

2. Start combat:
   - combatStore.startBoss(gameStore.secretRoomsFound)
   - uiStore.showBossHp()
   - Show combat action buttons (AnimatePresence in ActionBar)
   - Apply screen tint (Phase 1 tint via CSS variable)

━━━ STEP 2: handleBossAction ━━━
Full combat logic in useCommandParser.ts:

function handleBossAction(action: string):
  if !combatStore.active: return

  // Process poison at start of turn
  if (combatStore.poisonTurns > 0):
    const poisonDmg = playerStore.takeDamage(5)  // bypasses DEF for poison
    combatStore.decrementPoison()
    print('combat-boss', `☠ POISON: ${poisonDmg} HP drained. (${combatStore.poisonTurns} turns left)`)
    playSound('damage')

  // Decrement debug cooldown
  combatStore.decrementDebugCooldown()

  print('separator', '')

  switch(action):
    case 'attack':
      const baseDmg = playerStore.stats.atk + randomInt(5, 15)
      const critChance = playerStore.stats.lck / 100
      const isCrit = Math.random() < critChance
      const dmg = isCrit ? Math.floor(baseDmg * 1.5) : baseDmg
      print('combat-player', `⚔ You ATTACK! ${isCrit ? '★ CRITICAL HIT! ' : ''}${dmg} damage!`)
      playSound('bossHit')
      processBossDamage(dmg)

    case 'magic':
      if (playerStore.stats.mp < 15): print('error', 'Not enough MP!'); return
      playerStore.spendMP(15)
      const magicBase = playerStore.stats.int + randomInt(15, 25)
      const magicCrit = Math.random() < 0.3
      const magicDmg = magicCrit ? Math.floor(magicBase * 1.5) : magicBase
      print('combat-player', `✨ MAGIC BLAST! ${magicCrit ? '★ CRITICAL! ' : ''}${magicDmg} magical damage!`)
      playSound('magic')
      processBossDamage(magicDmg)

    case 'debug':
      if (combatStore.debugCooldown > 0):
        print('error', `DEBUG on cooldown: ${combatStore.debugCooldown} turns.`); return
      const debugDmg = combatStore.bossPhase === 3 ? 55 : 30  // CSS phase bonus
      combatStore.applyDebugCooldown(2)
      print('combat-player', `🐛 DEBUGGER! Root cause found! ${debugDmg} TRUE damage!`)
      if (combatStore.bossPhase === 3):
        print('combat-player', `(Figma Shield amplifies debug in CSS chaos phase!)`)
      processBossDamage(debugDmg)

    case 'defend':
      combatStore.applyDefend()
      print('combat-player', `🛡 Defensive stance! Next hit halved. Figma Shield readied.`)

    case 'item':
      const potion = gameStore.inventory.find(i => i.id === 'health-potion')
      if (potion):
        gameStore.removeItem('health-potion')
        playerStore.healHP(40)
        print('combat-player', `🧪 Health Potion used! +40 HP (${playerStore.stats.hp}/${playerStore.stats.maxHp})`)
        playSound('heal')
      else:
        playerStore.healHP(10)
        print('combat-player', `☕ Emergency chai! +10 HP. You desperately need a potion.`)
        playSound('heal')
      return  // No boss attack on item use (balance choice)

    case 'flee':
      print('combat-boss', `"FLEE?! You are in a browser tab. There is no escape."`)
      print('story', 'Your escape attempt fails completely.')
      gameStore.unlockAchievement('pacifist')
      // Fall through to boss attack

  // Boss attacks back (after all non-item actions)
  setTimeout(() => executeBossAttack(), 800)

━━━ STEP 3: processBossDamage ━━━
function processBossDamage(dmg: number):
  if combatStore.miniBugsActive && combatStore.hasLivingMiniBugs():
    const result = combatStore.damageMiniBug(0, dmg)  // hit first living
    const target = combatStore.firstLivingMiniBug
    print('combat-player', `Hit ${target.name}! (${target.hp} HP remaining)`)
    if result (killed):
      print('success', `${target.name} eliminated! "Fine, we'll scope it for v2."`)
      playSound('pickup')
    if !combatStore.hasLivingMiniBugs():
      combatStore.deactivateMiniBugs()
      print('success', `★ All feature requests defeated! Boss vulnerable again!`)
  else:
    const { phaseCleared, nextPhase } = combatStore.damageBoss(dmg)
    addXP(5)
    if phaseCleared:
      if nextPhase:
        handlePhaseTransition(nextPhase)
      else:
        // No more phases — boss defeated
        setTimeout(() => executeBossDefeated(), 800)

━━━ STEP 4: executeBossAttack ━━━
function executeBossAttack():
  if !combatStore.active || combatStore.bossHp <= 0: return

  const phase = BOSS_PHASES[combatStore.bossPhase]
  const attack = phase.attacks[randomInt(0, phase.attacks.length - 1)]

  // Double attack chance in phase 2+
  const doubleAttack = combatStore.bossPhase >= 2 && Math.random() < 0.25

  function applyAttack(atk: BossAttack):
    let rawDmg = atk.dmg + (combatStore.bossPhase - 1) * 3
    let actualDmg = playerStore.takeDamage(rawDmg)  // applies DEF

    // Defense halves damage
    if combatStore.isDefending:
      actualDmg = Math.floor(actualDmg / 2)
      combatStore.clearDefend()
      print('system', '(Defensive stance absorbed half the damage!)')

    // Figma Shield in phase 3
    if combatStore.bossPhase === 3 && gameStore.hasItem('figma-shield'):
      actualDmg = Math.max(1, actualDmg - 10)
      print('system', '(Figma Shield DEF bonus active!)')

    print('combat-boss', `${atk.msg} (${actualDmg} damage!)`)
    playSound('damage')

    // Apply effects
    if atk.effect === 'poison':
      combatStore.applyPoison(3)
      print('combat-boss', `☠ POISONED! Lose 5 HP per turn for 3 turns.`)
    if atk.effect === 'distort':
      triggerDistortEffect()

  applyAttack(attack)
  if doubleAttack:
    print('combat-boss', `⚡ The bug attacks AGAIN!`)
    setTimeout(() => applyAttack(phase.attacks[randomInt(0, phase.attacks.length - 1)]), 350)

  // Check player death
  if playerStore.stats.hp <= 1:
    print('separator', '')
    print('error', `════════════════════════════════════════`)
    print('error', `           YOU WERE DEFEATED             `)
    print('error', `  The Great Bug overwhelmed you.        `)
    print('error', `  Type REVIVE to restore and continue.  `)
    print('error', `════════════════════════════════════════`)
    combatStore.pauseCombat()

function triggerDistortEffect():
  const layout = document.getElementById('game-layout')
  if !layout: return
  layout.classList.add('animate-screen-shake')
  setTimeout(() => layout.classList.remove('animate-screen-shake'), 400)

━━━ STEP 5: Phase Transitions ━━━
function handlePhaseTransition(nextPhase: number):
  const prev = BOSS_PHASES[nextPhase - 1]
  const next = BOSS_PHASES[nextPhase]

  addXP(30)
  print('gap', '')
  print('boss-speech', prev.defeatMsg, { speed: 50 })
  print('loot', `★ PHASE ${nextPhase - 1} CLEARED! +30 XP!`)
  print('gap', '')
  print('boss-speech', next.enterMsg, { speed: 50 })

  // Phase 4: spawn mini-bugs
  if nextPhase === 4:
    combatStore.activateMiniBugs()
    MINI_BUGS.forEach(bug => {
      print('combat-boss', `Mini-Bug: ${bug.name} — "${bug.msg}"`)
    })

  // Apply screen tint
  document.documentElement.style.setProperty('--boss-tint', next.screenTint)

  // Update boss bar label
  // (handled by combatStore.bossPhase reactive update)

━━━ STEP 6: Victory Sequence ━━━
function executeBossDefeated():
  combatStore.clearCombat()
  uiStore.hideBossHp()
  gameStore.defeatedBoss()
  gameStore.completeQuest('q-boss')
  gameStore.completeQuest('q-contact')
  gameStore.unlockContact()
  gameStore.addItem(ITEMS['bug-slayer'])
  gameStore.unlockAchievement('speed-runner')  // time check inside achievement logic

  // Survivor achievement
  if playerStore.stats.hp < 10:
    gameStore.unlockAchievement('survivor')

  addXP(100)
  playSound('victory')

  // Screen flash effect via CSS
  document.getElementById('center-panel')?.classList.add('victory-flash')
  setTimeout(() => document.getElementById('center-panel')?.classList.remove('victory-flash'), 500)

  // Victory sequence text (staggered, all via typewriter queue)
  print('separator', '')
  print('gap', '')
  // Print large VICTORY text
  print('room-title', '★ ══════ VICTORY ══════ ★')
  print('gap', '')
  print('boss-speech', BOSS_PHASES[combatStore.bossPhase].defeatMsg, { speed: 55 })
  print('gap', '')
  print('story', 'The corrupted code dissolves. The air clears.')
  print('story', 'A golden chest materializes before you...')
  print('story', 'Inside: the developer\'s contact information, finally unlocked.')
  print('gap', '')
  print('loot', '══════════════════════════════════════════════')
  print('loot', '  QUEST COMPLETE: Defeat the Boss Bug ✓')
  print('loot', '  QUEST COMPLETE: Unlock Contact Info ✓')
  print('loot', `  +100 XP earned!`)
  print('loot', '══════════════════════════════════════════════')
  print('gap', '')

  // Contact info reveal (with callback after typing completes)
  setTimeout(() => {
    renderContactCard()
    setTimeout(() => renderScoreCard(), 1500)
    setTimeout(() => saveGame(), 2000)
  }, 2500)

━━━ STEP 7: ContactCard component ━━━
Create src/components/game/ContactCard.tsx:
Rendered into game output div via portal or direct DOM append.

Styled: border-2 border-gold bg-gold/5 p-5 my-3 animate-loot-glow

Content:
  Header: "🏆 CONTACT INFORMATION — UNLOCKED" font-display text-gold tracking-widest text-sm
  Divider
  Rows: each — icon + label + value (font-ui text-sm, color info for links)
    ✉ Email: [REPLACE: your email]
    🐙 GitHub: [REPLACE: github.com/yourname]
    💼 LinkedIn: [REPLACE: linkedin.com/in/yourname]
    📍 Location: [REPLACE: City, Country — Remote friendly]
    ✅ Status: "Available for hire!" (text-success)

Each link is a real <a> tag (email: mailto:, others: target="_blank")

━━━ STEP 8: ScoreCard component ━━━
Create src/components/game/ScoreCard.tsx:

Props: { player: PlayerStats, timePlayed: number, achievCount: number }

Content:
  "FINAL SCORE CARD" header (Cinzel)
  Stats row: Player name · Level · Time (MM:SS)
  Progress row: Rooms X/14 · Items X/12 · Achievements X/15
  Share button: styled gold, opens Twitter intent URL
    Text: "I conquered the Dev Dungeon RPG Portfolio! ⚔ Level {N} in {time} with {achiev}/15 achievements. {link} #DevDungeon #Portfolio"

━━━ STEP 9: Item System ━━━
In gameStore.addItem (already in store), also:
  - Apply stat bonuses to playerStore immediately
  - Trigger special items: tome-wisdom adds +20 maxMp
  - Trophy of proof: all stats +3

In giveItem function (used by room onFirstEnter):
  - Prevent duplicates
  - Print loot line
  - Play pickup sound
  - Add XP +15
  - Apply stat bonus

━━━ STEP 10: Room onFirstEnter implementations ━━━
Wire up all 13 room onFirstEnter callbacks (triggered in goRoom):

entrance: giveItem('rusty-sword'), giveItem('health-potion'), giveItem('health-potion')
skills: giveItem('react-crystal'), addXP(25), completeQuest('q-skills')
projects: giveItem('evidence-scroll'), addXP(25), completeQuest('q-projects')
about: giveItem('orb-knowledge'), addXP(20)
experience: giveItem('letter-rec'), addXP(20)
crossroads: addXP(10)
arena: giveItem('battle-blade'), addXP(15), incrementSecretRooms(), unlockAchiev if 3 secrets
secrets: giveItem('secret-gem'), addXP(30), healHP(20), incrementSecretRooms()
library: giveItem('tome-wisdom'), addXP(15)
forge: giveItem('forge-fragment'), addXP(20), healHP(15), incrementSecretRooms()
armory: giveItem('figma-shield'), giveItem('devtools-bow'), addXP(15)
treasury: giveItem('trophy-proof'), addXP(20)
boss: handled separately by boss fight logic

━━━ STEP 11: Arena Trophy Secret ━━━
In handleExamine('trophy') or examine targeting:
  Track which of 5 trophies examined in a local Set
  After all 5: DEF +10, achievement 'debugger' progress

━━━ STEP 12: Crossroads Secret Path ━━━
EXAMINE WALL in crossroads: unlock west → secrets route
Store as flag: crossroadsWestUnlocked in gameStore
In ROOMS.crossroads.exits: conditionally include west

OUTPUT: Full boss fight works. 4 phases with correct HP. Victory sequence runs. Contact card appears. Score card with share button works. All room items drop correctly. Achievement popups appear. No TypeScript errors.
```

---

## PHASE 6 PROMPT — PERSONALIZATION + SEO + DEPLOY

```
This is Phase 6 — final phase. Game is complete from Phase 5.
Personalize all content, optimize for production, and deploy.

━━━ STEP 1: Personalization — Create config file ━━━
Create src/data/personal.ts — a single source of truth:

export const PERSONAL = {
  // Basic info
  name:       '[YOUR FULL NAME]',
  initials:   '[YI]',           // 2 chars for avatar
  role:       'Frontend Developer',
  location:   '[City, Country]',
  email:      '[your@email.com]',
  github:     '[github.com/yourname]',
  linkedin:   '[linkedin.com/in/yourname]',
  twitter:    '[@yourhandle]',  // optional
  website:    '[yourname.dev]', // optional
  available:  true,
  yearsExp:   '[N]+',

  // One-liner for title screen
  tagline:    'Building interfaces that feel alive.',

  // Skills with honest percentages (max 99)
  skills: {
    core: [
      { name: 'JavaScript', pct: 0 },  // [REPLACE]
      { name: 'React',      pct: 0 },
      { name: 'CSS / SCSS', pct: 0 },
      { name: 'Next.js',    pct: 0 },
      { name: 'TypeScript', pct: 0 },
    ],
    creative: [
      { name: 'GSAP',          pct: 0 },
      { name: 'Framer Motion', pct: 0 },
      { name: 'Three.js',      pct: 0 },
      { name: 'WebGL / GLSL',  pct: 0 },
    ],
    tools: [
      { name: 'Figma',   pct: 0 },
      { name: 'Git',     pct: 0 },
      { name: 'Node.js', pct: 0 },
    ],
  },

  // 5 projects
  projects: [
    {
      title:  '[Project Name]',
      stack:  '[Tech · Stack · Here]',
      impact: '[One metric: e.g. 40% conversion increase]',
      desc:   '[2 sentence description]',
      live:   '[live url or null]',
      github: '[github url or null]',
    },
    // ... repeat x5 (5th can be "this portfolio")
  ],

  // Work experience (newest first)
  experience: [
    {
      title:   '[Job Title]',
      company: '[Company Name]',
      period:  '[Month Year – Present/Month Year]',
      wins: [
        '[Achievement 1]',
        '[Achievement 2]',
        '[Achievement 3]',
      ],
    },
    // ... 2-3 roles total
  ],

  // Real achievements (for treasury room)
  achievements: [
    '[Award/result 1 with metric]',
    '[Award/result 2 with metric]',
    '[Award/result 3 with metric]',
    '[Award/result 4 with metric]',
    '[Award/result 5 with metric]',
  ],

  // Bio (3-4 sentences)
  bio: '[Write your bio here. Be personal. Mention how you started coding. Mention what excites you.]',

  // Honest personality notes (for about/secrets rooms)
  personality: {
    strength1: '[Your genuine strength]',
    strength2: '[Your genuine strength]',
    weakness1: '[An honest weakness — shows self-awareness]',
    funFact1:  '[A fun/surprising dev fact about you]',
    opinion1:  '[An unpopular opinion you genuinely hold]',
  },
}

━━━ STEP 2: Update all rooms to use PERSONAL ━━━
In src/data/rooms.ts:
  Import PERSONAL at top
  Replace all [PLACEHOLDER] strings with PERSONAL.skills, PERSONAL.projects, etc.

Specifically update:
  - skills room look: generate ASCII bar chart from PERSONAL.skills arrays
  - projects room look: map PERSONAL.projects to scroll format
  - about room look: use PERSONAL.bio and PERSONAL.personality
  - experience room look: map PERSONAL.experience to drawer format
  - treasury room look: use PERSONAL.achievements

━━━ STEP 3: Update NPCs to use PERSONAL ━━━
In src/data/npcs.ts:
  - sage NPC firstVisit: reference PERSONAL.name and role
  - sage topics: use PERSONAL.personality for genuine answers
  - chronicler firstVisit: reference PERSONAL.yearsExp
  - great-bug defeated msg: reference PERSONAL.name

━━━ STEP 4: Update contact card and score card ━━━
In ContactCard.tsx and ScoreCard.tsx:
  Import PERSONAL and use all contact fields.
  Share text: use PERSONAL.name and PERSONAL.website.

━━━ STEP 5: OG Image ━━━
Create public/og-image.png:
  Size: 1200×630px
  Content: Dark bg (#080810), gold "DEV DUNGEON" in Cinzel, subtitle text, small ASCII dungeon art
  You can generate this with a Canvas script or use a tool like Figma/Canva.
  Update meta tags in index.html to reference it.

━━━ STEP 6: Performance optimizations ━━━

In vite.config.ts, add:
  build.rollupOptions.output.manualChunks:
    'vendor': ['react', 'react-dom']
    'motion': ['framer-motion', 'gsap']
    'audio': ['tone']
    'particles': ['@tsparticles/react', '@tsparticles/slim']
    'state': ['zustand', 'immer']
    'persistence': ['idb-keyval', 'zod']

Add to index.html:
  <link rel="preload"> for Cinzel font (woff2)
  <link rel="preload"> for Crimson Pro font (woff2)

Lazy-load Tone.js and tsParticles (they're large):
  const Tone = await import('tone')
  const { loadSlim } = await import('@tsparticles/slim')

━━━ STEP 7: Analytics events ━━━
Create src/lib/analytics.ts:

import { track } from '@vercel/analytics'

export const trackEvent = {
  gameStarted: (playerName: string) => track('game_started', { playerName }),
  roomVisited: (roomId: string) => track('room_visited', { roomId }),
  bossPhaseReached: (phase: number) => track('boss_phase', { phase }),
  bossDefeated: (timeSec: number, level: number) => track('boss_defeated', { timeSec, level }),
  contactRevealed: () => track('contact_revealed'),
  achievementUnlocked: (id: string) => track('achievement', { id }),
  shareClicked: () => track('share_clicked'),
}

Wire up in key locations (gameStore, combatStore, etc.)

━━━ STEP 8: Error boundaries ━━━
Create src/components/ErrorBoundary.tsx:
Class component error boundary.
Fallback UI: "Something crashed. Press F5 to restart the dungeon."
Wrap entire App in ErrorBoundary.

━━━ STEP 9: Final checklist — verify all ━━━

FUNCTIONALITY:
  □ Title screen: name input, new game, continue (if save exists)
  □ All 13 rooms: navigable, LOOK works, NPC TALK works
  □ Items drop in correct rooms, stats update
  □ Quests complete automatically on trigger
  □ All 15 achievements unlock with popups
  □ Boss fight: 4 phases (phase 4 if secrets found), all 6 moves work
  □ Victory sequence: contact card + score card + share button
  □ Save/load: game persists across page refresh
  □ Typewriter: all text types out, SPACE skips, instant for feedback
  □ Sounds: all 10 sound types play, mute works
  □ Easter eggs: sudo hire-me, Konami code, coffee, neofetch, forge
  □ Minimap: updates correctly, current room highlighted
  □ Achievement counter in right panel updates
  □ HP bar color changes at <60% and <30%

CONTENT:
  □ All PERSONAL data replaced — no placeholder text remains
  □ Real email/github/linkedin in contact card
  □ Real skill percentages
  □ Real project descriptions
  □ Real work history

PERFORMANCE:
  □ npm run build — no errors or warnings
  □ Lighthouse: Performance > 95, Accessibility > 90
  □ Initial JS bundle < 150KB gzipped
  □ Page loads in < 1.5s on fast 3G

MOBILE:
  □ 375px viewport: title screen usable, game playable
  □ Action buttons accessible without keyboard
  □ Text readable (min 16px font-body)
  □ No horizontal scroll

━━━ STEP 10: Deploy ━━━

Option A — Vercel (recommended):
  npm i -g vercel
  vercel --prod
  Set custom domain in Vercel dashboard

Create vercel.json:
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}

Option B — GitHub Actions + GitHub Pages:
  Create .github/workflows/deploy.yml (as shown in architecture section)

━━━ POST-LAUNCH: Sharing strategy ━━━

LinkedIn post:
  "I built a portfolio you can actually PLAY. It's a dark fantasy RPG where
   you explore a dungeon to discover my skills and projects. Defeat the boss
   to unlock my contact info. Link in comments 👇 #Frontend #Portfolio #WebDev"

Twitter/X:
  "My portfolio is a playable RPG dungeon 🗡️
   → Explore 14 rooms
   → Fight a 4-phase boss
   → Defeat it to unlock my contact info
   Built with React + TypeScript + Framer Motion + Tone.js
   [link]"

OUTPUT: Production-ready, fully personalized, deployed RPG portfolio. All PERSONAL data populated. Builds without errors. Lighthouse score > 95. Deployed and accessible via URL.
```

---

# ═══════════════════════════════════════════════════════════
# PART 6 — QUICK REFERENCE
# ═══════════════════════════════════════════════════════════

---

## 6.1 PHASE TIMELINE

| Phase | Name                          | Estimated Time | Key Deliverable                     |
|-------|-------------------------------|----------------|-------------------------------------|
| 1     | Setup + Types + Config        | 10 min         | Project scaffolded, types defined   |
| 2     | Stores + Data Layer           | 15 min         | All stores + 13 rooms of data       |
| 3     | Layout Components             | 20 min         | Beautiful UI shell, all panels      |
| 4     | Game Engine + Commands        | 20 min         | Fully playable, all rooms navigable |
| 5     | Boss Fight + Victory          | 15 min         | Complete game loop                  |
| 6     | Personalization + Deploy      | 20 min         | Live at real URL                    |
| **Total** |                           | **~100 min**   | **Production-ready portfolio**      |

---

## 6.2 FILE CHECKLIST

```
Phase 1 creates:
  package.json, vite.config.ts, tailwind.config.ts, tsconfig.json,
  postcss.config.js, .eslintrc.cjs, .prettierrc,
  src/types/game.types.ts, src/types/player.types.ts, src/types/index.ts,
  src/lib/schemas.ts, src/lib/cn.ts,
  src/styles/globals.css, src/styles/tailwind.css,
  index.html, src/main.tsx, src/App.tsx

Phase 2 creates:
  src/data/items.ts, src/data/achievements.ts, src/data/boss.ts,
  src/data/npcs.ts, src/data/rooms.ts, src/data/commands.ts,
  src/store/playerStore.ts, src/store/gameStore.ts,
  src/store/combatStore.ts, src/store/uiStore.ts, src/store/index.ts

Phase 3 creates:
  src/components/particles/EmberParticles.tsx,
  src/components/screens/TitleScreen.tsx,
  src/components/ui/TypewriterText.tsx,
  src/components/ui/StatBar.tsx,
  src/components/ui/AchievementPopup.tsx,
  src/components/ui/Button.tsx,
  src/components/layout/Header.tsx,
  src/components/layout/LeftPanel.tsx,
  src/components/layout/RightPanel.tsx,
  src/components/layout/CenterPanel.tsx,
  src/components/layout/ActionBar.tsx,
  src/components/layout/GameLayout.tsx,
  src/components/game/Minimap.tsx,
  src/components/game/BossHpBar.tsx

Phase 4 creates:
  src/hooks/useTypewriter.ts, src/hooks/useSounds.ts,
  src/hooks/useSaveLoad.ts, src/hooks/useGameTimer.ts,
  src/hooks/useKonami.ts, src/hooks/useCommandParser.ts,
  src/components/game/GameOutput.tsx,
  src/components/game/OutputLine.tsx,
  src/components/game/CommandInput.tsx

Phase 5 creates:
  src/components/game/ContactCard.tsx,
  src/components/game/ScoreCard.tsx

Phase 6 creates:
  src/data/personal.ts,
  src/lib/analytics.ts,
  src/components/ErrorBoundary.tsx,
  public/og-image.png,
  vercel.json,
  .github/workflows/deploy.yml
```

---

## 6.3 CTRL+F REPLACEMENT GUIDE (Phase 6)

| Find This                    | Replace With                     |
|------------------------------|----------------------------------|
| `[YOUR FULL NAME]`           | Your actual name                 |
| `[YI]`                       | Your 2-letter initials           |
| `[your@email.com]`           | Your real email                  |
| `[github.com/yourname]`      | Your GitHub URL                  |
| `[linkedin.com/in/yourname]` | Your LinkedIn URL                |
| `[@yourhandle]`              | Your Twitter handle              |
| `[City, Country]`            | Your actual location             |
| `[N]+`                       | Your years of experience         |
| `[Project Name]`             | Your real project names (×5)     |
| `[Tech · Stack · Here]`      | Your real tech stacks (×5)       |
| `[Job Title]`                | Your real job titles (×2-3)      |
| `[Company Name]`             | Your real companies (×2-3)       |
| `[Achievement 1-5]`          | Your real achievements with data |
| `[REPLACE: bio]`             | Your actual bio text             |

---

## 6.4 COMMANDS QUICK REFERENCE

```
Navigation:    GO N/S/E/W  or  N/S/E/W
Examine:       LOOK  |  EXAMINE [target]
Interact:      TALK  |  TALK [topic]
Character:     STATS  |  INVENTORY  |  QUESTS  |  ACHIEVEMENTS
Utility:       MAP  |  SAVE  |  LOAD  |  HELP  |  SKIP
Combat:        ATTACK  |  MAGIC  |  DEBUG  |  DEFEND  |  ITEM  |  FLEE
Recovery:      REVIVE
Easter Eggs:   sudo hire-me  |  coffee  |  neofetch  |  forge  |  ↑↑↓↓←→←→BA
```

---

*Document end. Good luck building, adventurer. ⚔️*
