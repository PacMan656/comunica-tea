import React, { useMemo, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Colors } from '../../constants/theme/colors'
import { lose, rewardOnWin } from '../../store/progress'


const pool = [
    { word: 'Alegre', emoji: '🙂' }, { word: 'Triste', emoji: '😢' }, { word: 'Bravo', emoji: '😠' }, { word: 'Surpreso', emoji: '😮' },
    { word: 'Assustado', emoji: '😨' }, { word: 'Orgulhoso', emoji: '😌' }, { word: 'Confuso', emoji: '😕' }, { word: 'Envergonhado', emoji: '😳' },
]


export default function Emotions() {
    const opts = useMemo(() => shuffle(pool).slice(0, 4), [])
    const correct = useMemo(() => opts[Math.floor(Math.random() * opts.length)], [opts])
    const [state, setState] = useState<'idle' | 'win' | 'lose'>('idle')


    function shuffle<T>(arr: T[]): T[] { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a }


    const choose = (w: string) => {
        if (w === correct.word) { setState('win'); rewardOnWin('emotions') }
        else { setState('lose'); lose('emotions') }
    }


    return (
        <View style={s.wrap}>
            <Text style={s.title}>Emoções & Expressões</Text>
            <Text style={s.target}>Qual é: <Text style={{ fontWeight: '900' }}>{correct.word}</Text>?</Text>
            <View style={s.grid}>
                {opts.map(o => (
                    <Pressable key={o.word} onPress={() => choose(o.word)} style={s.cell}>
                        <Text style={{ fontSize: 44 }}>{o.emoji}</Text>
                    </Pressable>
                ))}
            </View>
            {state === 'win' && <Text style={[s.fb, { color: Colors.positive }]}>Muito bem! ✨</Text>}
            {state === 'lose' && <Text style={[s.fb, { color: Colors.danger }]}>Tente outra vez.</Text>}
        </View>
    )
}


const s = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: Colors.bg, padding: 16 },
    title: { fontSize: 24, fontWeight: '800', color: Colors.text, marginBottom: 10 },
    target: { fontSize: 18 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 16 },
    cell: { width: '47%', aspectRatio: 1, backgroundColor: Colors.card, borderRadius: 14, alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOpacity: .06, shadowRadius: 6, elevation: 1 },
    fb: { marginTop: 12, fontWeight: '700' }
})