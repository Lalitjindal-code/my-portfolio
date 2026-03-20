import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { nanoid } from 'nanoid'
import type { OutputLine, LineType, Achievement } from '@/types'

interface TypewriterQueueItem {
  id: string
  type: LineType
  text: string
  speed: number
  npcName?: string
}

interface UIStore {
  // State
  output: OutputLine[]
  isTyping: boolean
  typewriterQueue: TypewriterQueueItem[]
  skipRequested: boolean
  achievementPopup: Achievement | null
  bossHpVisible: boolean
  combatActionsVisible: boolean
  secretThemeActive: boolean
  muted: boolean

  // Actions
  addOutputLine: (line: OutputLine) => void
  queueText: (
    type: LineType,
    text: string,
    options?: { speed?: number; npcName?: string }
  ) => void
  dequeueText: () => TypewriterQueueItem | null
  setTyping: (val: boolean) => void
  requestSkip: () => void
  clearSkip: () => void
  showAchievementPopup: (ach: Achievement) => void
  hideAchievementPopup: () => void
  showBossHp: () => void
  hideBossHp: () => void
  showCombatActions: () => void
  hideCombatActions: () => void
  toggleMute: () => void
  activateSecretTheme: () => void
  clearOutput: () => void
  reset: () => void
}

export const useUIStore = create<UIStore>()(
  immer((set, get) => ({
    output: [],
    isTyping: false,
    typewriterQueue: [],
    skipRequested: false,
    achievementPopup: null,
    bossHpVisible: false,
    combatActionsVisible: false,
    secretThemeActive: false,
    muted: false,

    addOutputLine: (line: OutputLine) => {
      set((state) => {
        state.output.push(line)
      })
    },

    queueText: (
      type: LineType,
      text: string,
      options?: { speed?: number; npcName?: string }
    ) => {
      const item: TypewriterQueueItem = {
        id: nanoid(),
        type,
        text,
        speed: options?.speed ?? getDefaultSpeed(type),
        npcName: options?.npcName,
      }
      set((state) => {
        state.typewriterQueue.push(item)
      })
    },

    dequeueText: () => {
      const queue = get().typewriterQueue
      if (queue.length === 0) return null
      const item = queue[0]
      set((state) => {
        state.typewriterQueue.shift()
      })
      return item
    },

    setTyping: (val: boolean) => {
      set((state) => {
        state.isTyping = val
      })
    },

    requestSkip: () => {
      set((state) => {
        state.skipRequested = true
      })
    },

    clearSkip: () => {
      set((state) => {
        state.skipRequested = false
      })
    },

    showAchievementPopup: (ach: Achievement) => {
      set((state) => {
        state.achievementPopup = ach as Achievement
      })
    },

    hideAchievementPopup: () => {
      set((state) => {
        state.achievementPopup = null
      })
    },

    showBossHp: () => {
      set((state) => {
        state.bossHpVisible = true
      })
    },

    hideBossHp: () => {
      set((state) => {
        state.bossHpVisible = false
      })
    },

    showCombatActions: () => {
      set((state) => {
        state.combatActionsVisible = true
      })
    },

    hideCombatActions: () => {
      set((state) => {
        state.combatActionsVisible = false
      })
    },

    toggleMute: () => {
      set((state) => {
        state.muted = !state.muted
      })
    },

    activateSecretTheme: () => {
      set((state) => {
        state.secretThemeActive = true
      })
    },

    clearOutput: () => {
      set((state) => {
        state.output = []
      })
    },

    reset: () => {
      set((state) => {
        state.output = []
        state.isTyping = false
        state.typewriterQueue = []
        state.skipRequested = false
        state.achievementPopup = null
        state.bossHpVisible = false
        state.combatActionsVisible = false
        state.secretThemeActive = false
      })
    },
  }))
)

function getDefaultSpeed(type: LineType): number {
  switch (type) {
    case 'room-title':
    case 'boss-speech':
      return 45
    case 'npc':
    case 'npc-name':
      return 28
    case 'separator':
    case 'gap':
    case 'cmd':
    case 'success':
    case 'error':
    case 'loot':
    case 'system':
      return 0 // instant
    default:
      return 22
  }
}
