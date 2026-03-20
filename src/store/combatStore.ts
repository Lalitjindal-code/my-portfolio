import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { BOSS_PHASES, MINI_BUGS } from '@/data/boss'
import type { BossAttack } from '@/types'

interface CombatStore {
  // State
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
  lastPlayerAction: string | null
  turnCount: number
  paused: boolean

  // Actions
  startBoss: (secretsFound: number) => void
  damageBoss: (amount: number) => { phaseCleared: boolean; nextPhase: number | null }
  getBossAttack: () => BossAttack
  applyDefend: () => void
  clearDefend: () => void
  applyPoison: (turns: number) => void
  decrementPoison: () => void
  applyDebugCooldown: (turns: number) => void
  decrementDebugCooldown: () => void
  activateMiniBugs: () => void
  deactivateMiniBugs: () => void
  damageMiniBug: (index: number, amount: number) => boolean
  hasLivingMiniBugs: () => boolean
  firstLivingMiniBugIndex: () => number
  pauseCombat: () => void
  resumeCombat: () => void
  clearCombat: () => void
}

export const useCombatStore = create<CombatStore>()(
  immer((set, get) => ({
    active: false,
    bossHp: 200,
    bossMaxHp: 200,
    bossPhase: 1,
    bossCurrentPhaseHp: 60,
    debugCooldown: 0,
    poisonTurns: 0,
    isDefending: false,
    phase4Unlocked: false,
    miniBugsActive: false,
    miniBugs: [],
    lastPlayerAction: null,
    turnCount: 0,
    paused: false,

    startBoss: (secretsFound: number) => {
      const totalHp = secretsFound >= 3 ? 200 : 165 // 60+55+50 without phase4, +35 with
      set((state) => {
        state.active = true
        state.bossHp = totalHp
        state.bossMaxHp = totalHp
        state.bossPhase = 1
        state.bossCurrentPhaseHp = BOSS_PHASES[1].hp
        state.phase4Unlocked = secretsFound >= 3
        state.debugCooldown = 0
        state.poisonTurns = 0
        state.isDefending = false
        state.miniBugsActive = false
        state.miniBugs = []
        state.turnCount = 0
        state.paused = false
      })
    },

    damageBoss: (amount: number) => {
      let phaseCleared = false
      let nextPhase: number | null = null

      set((state) => {
        state.bossCurrentPhaseHp -= amount
        state.bossHp = Math.max(0, state.bossHp - amount)
        state.turnCount += 1

        if (state.bossCurrentPhaseHp <= 0) {
          phaseCleared = true
          const currentPhase = state.bossPhase

          if (currentPhase < 3 || (currentPhase === 3 && state.phase4Unlocked)) {
            nextPhase = currentPhase + 1
            state.bossPhase = nextPhase
            state.bossCurrentPhaseHp = BOSS_PHASES[nextPhase].hp
          } else {
            // Boss fully defeated
            state.bossHp = 0
            nextPhase = null
          }
        }
      })

      return { phaseCleared, nextPhase }
    },

    getBossAttack: () => {
      const phase = get().bossPhase
      const attacks = BOSS_PHASES[phase].attacks
      return attacks[Math.floor(Math.random() * attacks.length)]
    },

    applyDefend: () => {
      set((state) => {
        state.isDefending = true
      })
    },

    clearDefend: () => {
      set((state) => {
        state.isDefending = false
      })
    },

    applyPoison: (turns: number) => {
      set((state) => {
        state.poisonTurns = turns
      })
    },

    decrementPoison: () => {
      set((state) => {
        if (state.poisonTurns > 0) state.poisonTurns -= 1
      })
    },

    applyDebugCooldown: (turns: number) => {
      set((state) => {
        state.debugCooldown = turns
      })
    },

    decrementDebugCooldown: () => {
      set((state) => {
        if (state.debugCooldown > 0) state.debugCooldown -= 1
      })
    },

    activateMiniBugs: () => {
      set((state) => {
        state.miniBugsActive = true
        state.miniBugs = MINI_BUGS.map((b) => ({ ...b }))
      })
    },

    deactivateMiniBugs: () => {
      set((state) => {
        state.miniBugsActive = false
      })
    },

    damageMiniBug: (index: number, amount: number) => {
      let killed = false
      set((state) => {
        if (index >= 0 && index < state.miniBugs.length) {
          state.miniBugs[index].hp = Math.max(0, state.miniBugs[index].hp - amount)
          if (state.miniBugs[index].hp <= 0) killed = true
        }
      })
      return killed
    },

    hasLivingMiniBugs: () => {
      return get().miniBugs.some((b) => b.hp > 0)
    },

    firstLivingMiniBugIndex: () => {
      return get().miniBugs.findIndex((b) => b.hp > 0)
    },

    pauseCombat: () => {
      set((state) => {
        state.paused = true
      })
    },

    resumeCombat: () => {
      set((state) => {
        state.paused = false
      })
    },

    clearCombat: () => {
      set((state) => {
        state.active = false
        state.bossHp = 0
        state.bossPhase = 1
        state.bossCurrentPhaseHp = 0
        state.debugCooldown = 0
        state.poisonTurns = 0
        state.isDefending = false
        state.miniBugsActive = false
        state.miniBugs = []
        state.paused = false
      })
    },
  }))
)
