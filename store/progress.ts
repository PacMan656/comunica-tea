import AsyncStorage from '@react-native-async-storage/async-storage'


export type GameKey = 'breathe' | 'gng' | 'routine' | 'emotions' | 'simon'
export type GameProgress = {
plays: number
wins: number
streak: number
lastPlayedAt?: number
level: number // 1..5 progressivo por jogo
}


const KEY = 'progress:v1'


export async function loadProgress(): Promise<Record<GameKey, GameProgress>> {
const raw = await AsyncStorage.getItem(KEY)
if (raw) return JSON.parse(raw)
return {
breathe: { plays:0, wins:0, streak:0, level:1 },
gng: { plays:0, wins:0, streak:0, level:1 },
routine: { plays:0, wins:0, streak:0, level:1 },
emotions: { plays:0, wins:0, streak:0, level:1 },
simon: { plays:0, wins:0, streak:0, level:1 },
}
}


export async function updateProgress(game: GameKey, delta: Partial<GameProgress>) {
const cur = await loadProgress()
const prev = cur[game]
cur[game] = { ...prev, ...delta }
await AsyncStorage.setItem(KEY, JSON.stringify(cur))
}


export async function rewardOnWin(game: GameKey) {
const cur = await loadProgress()
const p = cur[game]
const wins = p.wins + 1
const streak = (p.streak ?? 0) + 1
let level = p.level
// Sobe de nível a cada 3 vitórias, até 5
if (wins % 3 === 0 && level < 5) level++
await updateProgress(game, { wins, streak, plays: p.plays + 1, lastPlayedAt: Date.now(), level })
}


export async function lose(game: GameKey) {
const cur = await loadProgress()
const p = cur[game]
await updateProgress(game, { plays: p.plays + 1, streak: 0, lastPlayedAt: Date.now() })
}