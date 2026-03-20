export const COMMAND_REGISTRY: Record<
  string,
  { description: string; usage: string; category: string }
> = {
  // Navigation
  'go': {
    description: 'Move in a direction',
    usage: 'GO NORTH | GO N | N',
    category: 'Navigation',
  },
  'look': {
    description: 'Examine current room in detail',
    usage: 'LOOK',
    category: 'Navigation',
  },
  'examine': {
    description: 'Examine a specific object or wall',
    usage: 'EXAMINE [target]',
    category: 'Navigation',
  },

  // Interaction
  'talk': {
    description: 'Speak with the room\'s NPC',
    usage: 'TALK | TALK [topic]',
    category: 'Interaction',
  },

  // Character
  'inventory': {
    description: 'List all items in your inventory',
    usage: 'INVENTORY | INV',
    category: 'Character',
  },
  'stats': {
    description: 'Show full character sheet with all stats',
    usage: 'STATS',
    category: 'Character',
  },
  'quests': {
    description: 'Show quest log with progress',
    usage: 'QUESTS',
    category: 'Character',
  },
  'achievements': {
    description: 'List all 15 achievements and unlock status',
    usage: 'ACHIEVEMENTS',
    category: 'Character',
  },
  'map': {
    description: 'Show dungeon map and room connections',
    usage: 'MAP',
    category: 'Character',
  },

  // Utility
  'save': {
    description: 'Save game progress to browser storage',
    usage: 'SAVE',
    category: 'Utility',
  },
  'load': {
    description: 'Load previously saved game',
    usage: 'LOAD',
    category: 'Utility',
  },
  'help': {
    description: 'Show all available commands',
    usage: 'HELP',
    category: 'Utility',
  },
  'skip': {
    description: 'Skip current typewriter animation',
    usage: 'SKIP | SPACE',
    category: 'Utility',
  },

  // Combat
  'attack': {
    description: 'Basic physical attack (ATK + random)',
    usage: 'ATTACK',
    category: 'Combat',
  },
  'magic': {
    description: 'Magic attack — 15 MP cost, high damage',
    usage: 'MAGIC',
    category: 'Combat',
  },
  'debug': {
    description: 'True damage, 2-turn cooldown. 2× in Phase 3',
    usage: 'DEBUG',
    category: 'Combat',
  },
  'defend': {
    description: 'Halve next incoming hit',
    usage: 'DEFEND',
    category: 'Combat',
  },
  'item': {
    description: 'Use a Health Potion (+40 HP) or emergency chai (+10 HP)',
    usage: 'ITEM',
    category: 'Combat',
  },
  'flee': {
    description: 'Attempt to flee (always fails)',
    usage: 'FLEE',
    category: 'Combat',
  },
  'revive': {
    description: 'Restore HP/MP after defeat',
    usage: 'REVIVE',
    category: 'Combat',
  },

  // Easter Eggs
  'neofetch': {
    description: 'Show OS-style system info',
    usage: 'NEOFETCH',
    category: 'Easter Egg',
  },
  'coffee': {
    description: 'Find the hidden coffee',
    usage: 'COFFEE | CHAI',
    category: 'Easter Egg',
  },
  'forge': {
    description: 'Secret command in The Library',
    usage: 'FORGE',
    category: 'Easter Egg',
  },
  'sudo hire-me': {
    description: 'Bypass boss, reveal contact info directly',
    usage: 'sudo hire-me',
    category: 'Easter Egg',
  },
}
