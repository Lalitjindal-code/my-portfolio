import type { RoomId, Item } from './game.types'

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
  lastPlayerAction: string | null
  turnCount: number
}

export interface SaveData {
  version: string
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
