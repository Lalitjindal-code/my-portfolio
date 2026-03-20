import { useGameStore, usePlayerStore } from '@/store'

function App() {
  const started = useGameStore((s) => s.started)
  const startGame = useGameStore((s) => s.startGame)
  const currentRoom = useGameStore((s) => s.currentRoom)
  const playerName = usePlayerStore((s) => s.stats.name)
  const setName = usePlayerStore((s) => s.setName)
  const level = usePlayerStore((s) => s.stats.level)

  if (!started) {
    return (
      <div className="flex items-center justify-center h-screen bg-void">
        <div className="text-center">
          <h1 className="font-display text-4xl md:text-6xl font-bold text-gold animate-title-pulse tracking-wider">
            DEV DUNGEON
          </h1>
          <p className="font-ui text-xs text-parchment-dim tracking-[0.4em] uppercase mt-4">
            Phase 2 Complete — Stores + Data Ready
          </p>
          <div className="mt-8 font-body text-parchment-dim text-lg italic max-w-md mx-auto">
            &ldquo;The dungeon awaits. All systems are go.&rdquo;
          </div>
          <div className="mt-6 flex flex-col gap-2 font-ui text-game-xs text-parchment-ghost">
            <span>✓ 12 Items · 15 Achievements · 13 NPCs</span>
            <span>✓ 13 Rooms · 4 Boss Phases · 25+ Commands</span>
            <span>✓ 4 Zustand Stores · Immer Middleware</span>
          </div>
          <button
            onClick={() => {
              setName('TestPlayer')
              startGame('TestPlayer')
              console.log('Game started! Check stores in DevTools.')
            }}
            className="mt-8 bg-gold/10 border border-gold text-gold font-display text-sm px-8 py-3 tracking-widest hover:bg-gold/20 transition-all cursor-pointer"
          >
            ⚔ TEST STORES
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center h-screen bg-void">
      <div className="text-center">
        <h1 className="font-display text-3xl font-bold text-gold animate-title-pulse">
          Game Started!
        </h1>
        <div className="mt-4 font-ui text-game-sm text-parchment-dim space-y-1">
          <p>Player: <span className="text-gold">{playerName}</span></p>
          <p>Level: <span className="text-gold">{level}</span></p>
          <p>Room: <span className="text-gold">{currentRoom}</span></p>
        </div>
        <p className="mt-6 font-ui text-game-xs text-parchment-ghost">
          Stores are working. Layout components coming in Phase 3.
        </p>
      </div>
    </div>
  )
}

export default App
