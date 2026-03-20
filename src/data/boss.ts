import type { BossPhase } from '@/types'

export const BOSS_PHASES: Record<number, BossPhase> = {
  1: {
    id: 1,
    name: 'TypeError Spawn',
    fullName: 'The Great Bug — Phase 1: TypeError Spawn',
    hp: 60,
    screenTint: 'rgba(30,50,100,0.15)',
    attacks: [
      {
        name: 'NULL_STRIKE',
        dmg: 10,
        msg: '💥 The TypeError hurls a null reference at you!',
        effect: null,
      },
      {
        name: 'UNDEFINED_SLASH',
        dmg: 15,
        msg: '⚡ "Cannot read properties of undefined!" — a slash of pure chaos!',
        effect: null,
      },
      {
        name: 'TYPE_MISMATCH',
        dmg: 12,
        msg: '🔀 The bug forces a type coercion — your defenses twist!',
        effect: null,
      },
    ],
    enterMsg:
      '"Heheheh... another developer thinks they can ship without type checking? I am TypeError — the first of your nightmares. Every unchecked variable, every missing null guard... I was born from YOUR laziness!"',
    defeatMsg:
      '"No... impossible! You... actually read the TypeScript docs?! This isn\'t over... my siblings are far worse..."',
  },
  2: {
    id: 2,
    name: 'Async Demon',
    fullName: 'The Great Bug — Phase 2: Async Demon',
    hp: 55,
    screenTint: 'rgba(10,60,20,0.15)',
    attacks: [
      {
        name: 'CALLBACK_HELL',
        dmg: 12,
        msg: '🌀 Nested callbacks wrap around you like chains! POISONED!',
        effect: 'poison',
      },
      {
        name: 'RACE_CONDITION',
        dmg: 18,
        msg: '⚡ A race condition strikes before you can await!',
        effect: null,
      },
      {
        name: 'MEMORY_LEAK',
        dmg: 8,
        msg: '💧 A slow memory leak drains your resources... POISONED!',
        effect: 'poison',
      },
      {
        name: 'PROMISE_REJECTED',
        dmg: 14,
        msg: '❌ An unhandled promise rejection cascades through your stack!',
        effect: 'double',
      },
    ],
    enterMsg:
      '"You defeated a mere TypeError? How quaint. I am the Async Demon — master of race conditions, sovereign of callback hell. Your promises will be rejected. Your awaits will timeout. Welcome to ASYNCHRONOUS SUFFERING."',
    defeatMsg:
      '"You... you actually understand the event loop?! Who ARE you?! No matter... the next one will break your CSS AND your spirit..."',
  },
  3: {
    id: 3,
    name: 'CSS Chaos',
    fullName: 'The Great Bug — Phase 3: CSS Chaos',
    hp: 50,
    screenTint: 'rgba(80,20,80,0.15)',
    attacks: [
      {
        name: 'SPECIFICITY_WAR',
        dmg: 15,
        msg: '🎯 !important !important !important — specificity overwhelms you!',
        effect: null,
      },
      {
        name: 'Z_INDEX_HELL',
        dmg: 20,
        msg: '📊 z-index: 999999 — layers of chaos stack upon you!',
        effect: null,
      },
      {
        name: 'FLOAT_COLLAPSE',
        dmg: 12,
        msg: '🌊 Your layout collapses! The world distorts around you!',
        effect: 'distort',
      },
      {
        name: 'BOX_MODEL_BREAK',
        dmg: 16,
        msg: '📦 The box model breaks — padding and margin become meaningless!',
        effect: null,
      },
    ],
    enterMsg:
      '"MWAHAHAHA! I am CSS Chaos — the one bug that no framework can save you from! Your flexbox will break. Your grid will misalign. Your z-index will become... INFINITE. Let\'s see how you handle a little VISUAL DESTRUCTION!"',
    defeatMsg:
      '"How?! You... you actually understand the cascade?! You know when to use Grid vs Flexbox?! This is unprecedented... But wait... do you hear that? Something WORSE approaches..."',
  },
  4: {
    id: 4,
    name: 'Scope Creep',
    fullName: 'The Great Bug — FINAL PHASE: Scope Creep',
    hp: 35,
    screenTint: 'rgba(100,40,0,0.15)',
    attacks: [
      {
        name: 'FEATURE_CREEP',
        dmg: 18,
        msg: '📋 "Can we also add dark mode, i18n, and a chatbot?" — massive scope damage!',
        effect: null,
      },
      {
        name: 'MOVING_GOALPOST',
        dmg: 22,
        msg: '🏈 The goalposts move! "Actually, we need this by YESTERDAY."',
        effect: null,
      },
      {
        name: 'DEADLINE_RUSH',
        dmg: 15,
        msg: '⏰ "Ship it NOW! We\'ll fix it in v2!" — rushed deadline damage!',
        effect: null,
      },
    ],
    enterMsg:
      '"You\'ve done well to reach this far, developer. But I am SCOPE CREEP — the ultimate boss. I cannot be debugged. I cannot be refactored. I am every "quick addition," every "small change," every "while you\'re at it." Your only choice... is to SHIP DESPITE ME."',
    defeatMsg:
      '"No... you actually SCOPED the project?! You said NO to feature requests?! You... you prioritized?! Impossible... I am defeated... The codebase... is clean... *dissolves into well-organized Jira tickets*"',
  },
}

export const MINI_BUGS = [
  {
    name: 'Feature Request #1: "Add blockchain"',
    hp: 15,
    maxHp: 15,
    msg: '"We should probably add Web3 support, right?"',
  },
  {
    name: 'Feature Request #2: "Make it pop more"',
    hp: 12,
    maxHp: 12,
    msg: '"The stakeholder says it needs more... pizzazz."',
  },
  {
    name: 'Feature Request #3: "One more sprint"',
    hp: 10,
    maxHp: 10,
    msg: '"This is definitely the LAST scope change, I promise."',
  },
]
