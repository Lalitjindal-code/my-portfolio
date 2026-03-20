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

export type CombatAction = 'attack' | 'magic' | 'debug' | 'defend' | 'item' | 'flee'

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
  phases?: Record<string, string>
}

export interface Achievement {
  id: string
  icon: string
  name: string
  description: string
  devFact: string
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
