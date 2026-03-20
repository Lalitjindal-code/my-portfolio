import { z } from 'zod'

const roomIdSchema = z.enum([
  'entrance', 'skills', 'projects', 'about',
  'experience', 'crossroads', 'arena', 'secrets',
  'library', 'forge', 'armory', 'treasury', 'boss',
])

const itemTypeSchema = z.enum(['weapon', 'armor', 'spell', 'key', 'consumable'])

export const itemSchema = z.object({
  id: z.string(),
  name: z.string(),
  icon: z.string(),
  type: itemTypeSchema,
  stat: z.enum(['atk', 'def', 'int', 'lck', 'hp', 'mp', 'all']).nullable(),
  val: z.number(),
  desc: z.string(),
})

export const playerStatsSchema = z.object({
  name: z.string(),
  level: z.number().int().min(1),
  hp: z.number().int(),
  maxHp: z.number().int(),
  mp: z.number().int(),
  maxMp: z.number().int(),
  xp: z.number().int(),
  xpToNextLevel: z.number().int(),
  atk: z.number().int(),
  def: z.number().int(),
  int: z.number().int(),
  lck: z.number().int(),
})

export const gameStateSchema = z.object({
  started: z.boolean(),
  currentRoom: roomIdSchema,
  visitedRooms: z.array(roomIdSchema),
  inventory: z.array(itemSchema),
  questsDone: z.array(z.string()),
  achievementsDone: z.array(z.string()),
  npcsTalked: z.array(z.string()),
  roomsLooked: z.array(z.string()),
  secretRoomsFound: z.number().int(),
  contactUnlocked: z.boolean(),
  bossDefeated: z.boolean(),
  timePlayed: z.number(),
  savedAt: z.number().optional(),
})

export const saveDataSchema = z.object({
  version: z.literal('2.0'),
  player: playerStatsSchema,
  game: gameStateSchema,
  savedAt: z.number(),
})
