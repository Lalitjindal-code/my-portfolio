import type { NPC } from '@/types'

export const NPCS: Record<string, NPC> = {
  'old-dev': {
    id: 'old-dev',
    name: 'The Old Developer',
    color: '#c9a84c',
    roomId: 'entrance',
    firstVisit:
      'Ah, a new adventurer! Welcome to the Dungeon of Dev. I\'ve been maintaining this codebase since jQuery was cool. Take this rusty sword — you\'ll need it. Head north to the Crystal Cavern to discover the skills within.',
    revisit:
      'Still here? The north passage leads to the Crystal Cavern. Don\'t forget to LOOK around — knowledge is power in this dungeon.',
    topics: {
      advice:
        'My advice? Talk to everyone, LOOK at everything, and never be afraid to explore hidden paths. The dungeon rewards curiosity above all.',
      dungeon:
        'This dungeon was built by a developer who believed portfolios should be experienced, not just read. Every room is a chapter of their story.',
      sword:
        'That rusty sword may look humble, but it represents every developer\'s first tool — the willingness to just start building, even when the code isn\'t pretty.',
      bugs:
        'The Great Bug lurks in the deepest chamber. It feeds on spaghetti code, unhandled promises, and CSS specificity wars. Prepare well before facing it.',
    },
  },
  'react-wizard': {
    id: 'react-wizard',
    name: 'The React Wizard',
    color: '#61dafb',
    roomId: 'skills',
    firstVisit:
      'Welcome to the Crystal Cavern, where skills crystallize into power! I am the React Wizard — keeper of component wisdom. Each crystal here represents a skill honed through countless deployments. Use LOOK to examine them closely.',
    revisit:
      'The crystals still pulse with knowledge. Each one represents years of practice and real-world application. Have you examined them all?',
    topics: {
      react:
        'React isn\'t just a library — it\'s a philosophy. Components, state, effects — the developer who built this dungeon thinks in React. Hooks replaced class components the way electricity replaced candles.',
      typescript:
        'TypeScript is the armor that prevents bugs before they\'re born. The developer types everything — no "any" allowed in production code. Well... almost never.',
      skills:
        'These crystals show honest skill levels — no inflated 100% bars here. The developer believes in transparency. A 75% in Three.js means "comfortable but still learning."',
      css:
        'CSS is both art and engineering. The developer has survived float-based layouts, mastered Flexbox, embraced Grid, and now wields Tailwind like a spell.',
    },
  },
  archivist: {
    id: 'archivist',
    name: 'The Archivist',
    color: '#a78bfa',
    roomId: 'projects',
    firstVisit:
      'Ah, you\'ve found The Archive! I am the Archivist, keeper of project scrolls. Each scroll contains a shipped project — real code, real metrics, real impact. Use LOOK to unroll them and see what was built.',
    revisit:
      'The scrolls remain ready for inspection. Each project tells a different story of problem-solving and delivery.',
    topics: {
      projects:
        'Five scrolls rest here — each one a different challenge conquered. Live links, GitHub repos, tech stacks — all real, all verified. No tutorial projects masquerading as portfolio pieces.',
      shipping:
        'The developer believes in shipping. An imperfect product in production teaches more than a perfect one in localhost. Every project here was deployed and used by real humans.',
      stack:
        'Different projects, different stacks — React, Next.js, Node, Python, whatever the problem demands. The developer picks tools based on the job, not personal preference.',
    },
  },
  sage: {
    id: 'sage',
    name: 'The Sage of Origins',
    color: '#34d399',
    roomId: 'about',
    firstVisit:
      'You stand in the Hall of Origins, traveler. I am the Sage — I know the developer\'s true story. Their strengths, their quirks, even their weaknesses. Use LOOK to see their character sheet, or ask me about specific topics.',
    revisit:
      'The Hall remembers all who visit. Have you asked about the developer\'s story? Their personality? Every hero has layers.',
    topics: {
      story:
        'The developer started coding out of curiosity — a simple HTML page that sparked an obsession. What began as a hobby became a career, driven by the belief that interfaces should feel alive, not just functional.',
      personality:
        'Strengths: obsessive attention to detail and a talent for making complex UIs feel simple. Weakness: tends to over-engineer personal projects (case in point: this entire RPG portfolio).',
      philosophy:
        'The developer believes that frontend development is where engineering meets art. Performance matters, but so does delight. Accessibility isn\'t optional. And the best code is code you don\'t have to write.',
      motivation:
        'What drives them? The moment a user interacts with something they built and it just feels right. That tiny moment of delight — that\'s the whole point.',
    },
  },
  chronicler: {
    id: 'chronicler',
    name: 'The Chronicler',
    color: '#f59e0b',
    roomId: 'experience',
    firstVisit:
      'The Experience Vault opens for you. I am the Chronicler — I record every professional chapter. Drawers line these walls, each containing a role, a company, and real achievements. LOOK to open them.',
    revisit:
      'The records are always available. Each drawer tells a story of growth, challenges, and shipped results.',
    topics: {
      career:
        'The developer\'s career arc shows steady growth — from junior hustling to learn everything, to mid-level owning features, to senior architecting systems. Each role built on the last.',
      growth:
        'Growth isn\'t just about learning new frameworks. It\'s about learning to say no, to estimate better, to mentor others, and to write code that humans can read.',
      future:
        'What\'s next? The developer wants to push the boundaries of web interfaces — creative coding, immersive experiences, the kind of work that makes people say "wait, this runs in a browser?"',
    },
  },
  oracle: {
    id: 'oracle',
    name: 'The Oracle',
    color: '#f472b6',
    roomId: 'crossroads',
    firstVisit:
      'The Crossroads — where all paths converge. I am the Oracle. North leads to the Boss Chamber, but only the prepared survive. Have you explored enough? Gathered items? The Great Bug awaits those who dare.',
    revisit:
      'Choose your path carefully. North to the boss, south to revisit skills. Have you found the secret passage? EXAMINE the walls...',
    topics: {
      boss:
        'The Great Bug has four phases — each representing a different category of developer nightmare. TypeError, async chaos, CSS madness, and worst of all... scope creep. Prepare well.',
      secrets:
        'This dungeon has hidden chambers. Look closely at walls, try unusual commands, explore paths that seem blocked. The curious are always rewarded.',
      preparation:
        'Before facing the boss: collect the Figma Shield from the Armory, stock up on potions, and raise your INT with magic items. The DEBUG move is your most powerful tool against the CSS Chaos phase.',
    },
  },
  veteran: {
    id: 'veteran',
    name: 'The Arena Veteran',
    color: '#ef4444',
    roomId: 'arena',
    firstVisit:
      'You found the Trial Arena! Not many discover this place. I am the Veteran — I test strength through combat challenges. Take this Battle-Worn Blade as proof of your explorer\'s spirit. LOOK around to find training dummies.',
    revisit:
      'The arena stands ready. Have you examined all the training trophies? Each one reveals a truth about the developer.',
    topics: {
      combat:
        'Combat in this dungeon is turn-based. ATTACK for reliable damage, MAGIC for burst (costs MP), DEBUG for true damage (has cooldown), DEFEND to halve incoming hits. Know when to use each.',
      strategy:
        'Against the boss: DEFEND before big hits, use DEBUG in Phase 3 for double damage, save potions for emergencies, and don\'t be afraid to use MAGIC — MP potions are scarce but the damage is worth it.',
    },
  },
  'shadow-self': {
    id: 'shadow-self',
    name: 'The Shadow Self',
    color: '#6366f1',
    roomId: 'secrets',
    firstVisit:
      'You found me — the Shadow Self. I live in the spaces between the lines of code. This chamber holds the developer\'s doubts, their imposter syndrome, and the fears they\'ve overcome. Take this Secret Gem — it represents the luck of those who persist.',
    revisit:
      'The shadows remember you. Every developer has doubts — the brave ones ship despite them.',
    topics: {
      doubts:
        'The developer sometimes wonders if they\'re good enough. Imposter syndrome doesn\'t disappear with experience — you just learn to ship code anyway.',
      fears:
        'Fear of breaking production. Fear of public code reviews. Fear of asking "dumb" questions. The developer has faced all of these and learned that growth lives on the other side of discomfort.',
      truth:
        'The truth about being a developer? Nobody knows everything. The best developers are the ones who know how to learn, how to ask questions, and when to take a break.',
    },
  },
  'ghost-dev': {
    id: 'ghost-dev',
    name: 'The Ghost Developer',
    color: '#94a3b8',
    roomId: 'library',
    firstVisit:
      'Boo! I\'m the Ghost Developer — I haunt the library of knowledge. These shelves contain every resource that shaped the developer\'s skills. Take this Tome of Wisdom. And hey... type FORGE if you want to see something cool.',
    revisit:
      'The library ghosts remember your visit. Have you tried the FORGE command yet? Hidden paths await the curious.',
    topics: {
      books:
        'The developer\'s bookshelf: "Eloquent JavaScript," "Don\'t Make Me Think," "Refactoring UI," and way too many open browser tabs saved as "Read Later." Spoiler: they never get read later.',
      learning:
        'Learning method: build something, break it, read the docs, fix it, repeat. The developer believes in hands-on learning over tutorial-watching. Tutorials are starting points, not destinations.',
    },
  },
  'forge-master': {
    id: 'forge-master',
    name: 'The Forge Master',
    color: '#f97316',
    roomId: 'forge',
    firstVisit:
      'The Code Forge — where side projects are born! I am the Forge Master. Here, ideas are hammered into prototypes and polished into tools. Not everything ships, but everything teaches. Take this Forge Fragment.',
    revisit:
      'The forge fires still burn. Side projects are the playground where developers learn without stakes.',
    topics: {
      sideprojects:
        'The developer always has 2-3 side projects simmering. Some ship, some don\'t — but every one teaches something new. This RPG portfolio? Biggest side project yet.',
      tools:
        'Favorite stack for side projects: Vite for speed, React for familiarity, Tailwind for styling velocity. Build fast, iterate faster.',
    },
  },
  merchant: {
    id: 'merchant',
    name: 'The Armory Keeper',
    color: '#06b6d4',
    roomId: 'armory',
    firstVisit:
      'Welcome to the Armory! I keep the finest defensive gear in the dungeon. This Figma Shield was forged from pixel-perfect mockups — it\'ll be invaluable against the CSS Chaos phase of the boss fight.',
    revisit:
      'The Figma Shield has already chosen its wielder. Use it wisely in the boss fight — it provides extra defense against CSS-based attacks.',
    topics: {
      shield:
        'The Figma Shield represents the developer\'s design skills. Understanding design isn\'t optional for frontend devs — it\'s a superpower. Pixel-perfect implementation comes from understanding design intent.',
      design:
        'The developer doesn\'t just "implement designs" — they collaborate with designers, suggest UX improvements, and sometimes design their own interfaces. This portfolio? Self-designed, obviously.',
    },
  },
  treasurer: {
    id: 'treasurer',
    name: 'The Treasurer',
    color: '#eab308',
    roomId: 'treasury',
    firstVisit:
      'The Treasury — where achievements are stored in gold! I am the Treasurer. These shelves hold real accomplishments — metrics, awards, and milestones. The Trophy of Proof is yours as acknowledgment.',
    revisit:
      'The achievements on display are all real — backed by data and verified by colleagues. No fluff, no filler.',
    topics: {
      achievements:
        'Every achievement displayed here comes with numbers. The developer doesn\'t claim "improved performance" — they say "reduced load time by 40%." Specifics matter.',
      metrics:
        'Metrics the developer tracks: build time, Lighthouse scores, bundle size, user engagement rates. If you can\'t measure it, you can\'t improve it.',
    },
  },
  'great-bug': {
    id: 'great-bug',
    name: 'The Great Bug',
    color: '#dc2626',
    roomId: 'boss',
    firstVisit:
      'SO... you\'ve finally arrived. I\'ve been watching you explore, collecting your little items, talking to your little NPCs. How adorable. I am THE GREAT BUG — the culmination of every error, every crash, every "it works on my machine." PREPARE TO BE DEBUGGED.',
    revisit:
      'Back for more? The Great Bug never truly dies — it only gets patched.',
    phases: {
      phase1: 'You think strong typing will save you? I AM the type error!',
      phase2: 'Feel the ASYNC PAIN! Your promises... are REJECTED!',
      phase3: 'HAHAHA! Let\'s see how you handle some CSS CHAOS! Your layout... WILL BREAK!',
      phase4: 'SCOPE CREEP! You\'ll never ship! The requirements keep CHANGING!',
      defeated:
        'Impossible... you actually wrote clean, maintainable, well-tested code?! I... I am defeated. The codebase is... beautiful. *dissolves into properly handled error logs*',
    },
  },
}
