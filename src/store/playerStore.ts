import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import type { PlayerStats, Item } from '@/types'

interface PlayerStore {
  stats: PlayerStats

  setName: (name: string) => void
  addXP: (amount: number) => void
  levelUp: () => void
  healHP: (amount: number) => void
  takeDamage: (amount: number) => number
  spendMP: (amount: number) => boolean
  restoreMP: (amount: number) => void
  applyItemStat: (item: Item) => void
  fullRestore: () => void
  reset: () => void
}

const INITIAL_STATS: PlayerStats = {
  name: 'Adventurer',
  level: 1,
  hp: 100,
  maxHp: 100,
  mp: 60,
  maxMp: 60,
  xp: 0,
  xpToNextLevel: 100,
  atk: 10,
  def: 5,
  int: 8,
  lck: 5,
}

export const usePlayerStore = create<PlayerStore>()(
  immer((set, get) => ({
    stats: { ...INITIAL_STATS },

    setName: (name: string) => {
      set((state) => {
        state.stats.name = name
      })
    },

    addXP: (amount: number) => {
      set((state) => {
        state.stats.xp += amount
        // Handle multiple level-ups from a single XP gain
        while (state.stats.xp >= state.stats.xpToNextLevel) {
          state.stats.xp -= state.stats.xpToNextLevel
          state.stats.level += 1
          state.stats.maxHp += 10
          state.stats.hp = state.stats.maxHp
          state.stats.maxMp += 5
          state.stats.mp = state.stats.maxMp
          state.stats.atk += 2
          state.stats.def += 2
          state.stats.int += 2
          state.stats.lck += 1
          state.stats.xpToNextLevel = Math.floor(state.stats.xpToNextLevel * 1.3)
        }
      })
    },

    levelUp: () => {
      set((state) => {
        state.stats.level += 1
        state.stats.maxHp += 10
        state.stats.hp = state.stats.maxHp
        state.stats.maxMp += 5
        state.stats.mp = state.stats.maxMp
        state.stats.atk += 2
        state.stats.def += 2
        state.stats.int += 2
        state.stats.lck += 1
        state.stats.xp = 0
        state.stats.xpToNextLevel = Math.floor(state.stats.xpToNextLevel * 1.3)
      })
    },

    healHP: (amount: number) => {
      set((state) => {
        state.stats.hp = Math.min(state.stats.hp + amount, state.stats.maxHp)
      })
    },

    takeDamage: (amount: number) => {
      const def = get().stats.def
      const reduction = Math.floor(def * 0.3)
      const actualDamage = Math.max(1, amount - reduction)
      set((state) => {
        state.stats.hp = Math.max(0, state.stats.hp - actualDamage)
      })
      return actualDamage
    },

    spendMP: (amount: number) => {
      if (get().stats.mp < amount) return false
      set((state) => {
        state.stats.mp -= amount
      })
      return true
    },

    restoreMP: (amount: number) => {
      set((state) => {
        state.stats.mp = Math.min(state.stats.mp + amount, state.stats.maxMp)
      })
    },

    applyItemStat: (item: Item) => {
      set((state) => {
        if (!item.stat || item.val === 0) return

        if (item.stat === 'all') {
          state.stats.atk += item.val
          state.stats.def += item.val
          state.stats.int += item.val
          state.stats.lck += item.val
          return
        }

        switch (item.stat) {
          case 'atk': state.stats.atk += item.val; break
          case 'def': state.stats.def += item.val; break
          case 'int': state.stats.int += item.val; break
          case 'lck': state.stats.lck += item.val; break
          case 'hp': state.stats.hp = Math.min(state.stats.hp + item.val, state.stats.maxHp); break
          case 'mp': state.stats.mp = Math.min(state.stats.mp + item.val, state.stats.maxMp); break
        }
      })
    },

    fullRestore: () => {
      set((state) => {
        state.stats.hp = state.stats.maxHp
        state.stats.mp = state.stats.maxMp
      })
    },

    reset: () => {
      set((state) => {
        Object.assign(state.stats, INITIAL_STATS)
      })
    },
  }))
)
