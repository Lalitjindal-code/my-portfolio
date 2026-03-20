import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import type { RoomId, Item } from '@/types'

interface GameStore {
  // State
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
  arenaBonus: boolean
  arenaExamined: Set<string>
  coffeeFound: boolean
  crossroadsWestUnlocked: boolean

  // Actions
  startGame: (playerName: string) => void
  goRoom: (roomId: RoomId) => void
  addItem: (item: Item) => void
  removeItem: (itemId: string) => void
  hasItem: (itemId: string) => boolean
  completeQuest: (questId: string) => void
  unlockAchievement: (achievId: string) => void
  markNPCTalked: (npcId: string) => void
  markRoomLooked: (roomId: RoomId) => void
  incrementSecretRooms: () => void
  unlockContact: () => void
  defeatedBoss: () => void
  incrementTime: () => void
  markArenaExamined: (trophyId: string) => void
  setArenaBonus: (val: boolean) => void
  setCoffeeFound: () => void
  unlockCrossroadsWest: () => void
  reset: () => void
}

export const useGameStore = create<GameStore>()(
  immer((set, get) => ({
    started: false,
    currentRoom: 'entrance' as RoomId,
    visitedRooms: new Set<RoomId>(),
    inventory: [],
    questsDone: new Set<string>(),
    achievementsDone: new Set<string>(),
    npcsTalked: new Set<string>(),
    roomsLooked: new Set<string>(),
    secretRoomsFound: 0,
    contactUnlocked: false,
    bossDefeated: false,
    timePlayed: 0,
    arenaBonus: false,
    arenaExamined: new Set<string>(),
    coffeeFound: false,
    crossroadsWestUnlocked: false,

    startGame: () => {
      set((state) => {
        state.started = true
      })
    },

    goRoom: (roomId: RoomId) => {
      set((state) => {
        state.currentRoom = roomId
        state.visitedRooms.add(roomId)
      })
    },

    addItem: (item: Item) => {
      set((state) => {
        // Prevent duplicates except consumables
        if (item.type !== 'consumable' && state.inventory.some((i) => i.id === item.id)) return
        state.inventory.push(item)
      })
    },

    removeItem: (itemId: string) => {
      set((state) => {
        const idx = state.inventory.findIndex((i) => i.id === itemId)
        if (idx !== -1) state.inventory.splice(idx, 1)
      })
    },

    hasItem: (itemId: string) => {
      return get().inventory.some((i) => i.id === itemId)
    },

    completeQuest: (questId: string) => {
      set((state) => {
        state.questsDone.add(questId)
      })
    },

    unlockAchievement: (achievId: string) => {
      set((state) => {
        state.achievementsDone.add(achievId)
      })
    },

    markNPCTalked: (npcId: string) => {
      set((state) => {
        state.npcsTalked.add(npcId)
      })
    },

    markRoomLooked: (roomId: RoomId) => {
      set((state) => {
        state.roomsLooked.add(roomId)
      })
    },

    incrementSecretRooms: () => {
      set((state) => {
        state.secretRoomsFound += 1
      })
    },

    unlockContact: () => {
      set((state) => {
        state.contactUnlocked = true
      })
    },

    defeatedBoss: () => {
      set((state) => {
        state.bossDefeated = true
      })
    },

    incrementTime: () => {
      set((state) => {
        state.timePlayed += 1
      })
    },

    markArenaExamined: (trophyId: string) => {
      set((state) => {
        state.arenaExamined.add(trophyId)
      })
    },

    setArenaBonus: (val: boolean) => {
      set((state) => {
        state.arenaBonus = val
      })
    },

    setCoffeeFound: () => {
      set((state) => {
        state.coffeeFound = true
      })
    },

    unlockCrossroadsWest: () => {
      set((state) => {
        state.crossroadsWestUnlocked = true
      })
    },

    reset: () => {
      set((state) => {
        state.started = false
        state.currentRoom = 'entrance'
        state.visitedRooms = new Set()
        state.inventory = []
        state.questsDone = new Set()
        state.achievementsDone = new Set()
        state.npcsTalked = new Set()
        state.roomsLooked = new Set()
        state.secretRoomsFound = 0
        state.contactUnlocked = false
        state.bossDefeated = false
        state.timePlayed = 0
        state.arenaBonus = false
        state.arenaExamined = new Set()
        state.coffeeFound = false
        state.crossroadsWestUnlocked = false
      })
    },
  }))
)
