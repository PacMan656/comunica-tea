import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../../constants/theme/colors';
import { lose, rewardOnWin } from '../../store/progress';

const pads = [
    { id: 0, label: 'A', color: '#7CFC00' },
    { id: 1, label: 'B', color: '#1E90FF' },
    { id: 2, label: 'C', color: '#FFD700' },
    { id: 3, label: 'D', color: '#FF6347' },
]


export default function Simon() {
    const [seq, setSeq] = useState<number[]>([])
    const [pos, setPos] = useState(0)
    const [showing, setShowing] = useState(false)
    const [score, setScore] = useState(0)


    useEffect(() => { start() }, [])


    const start = () => {
        const first = Math.floor(Math.random() * 4)
        setSeq([first]); setPos(0); setScore(0); setShowing(true)
        setTimeout(() => setShowing(false), 800)
    }


    const press = (id: number) => {
        if (showing) return
        if (id === seq[pos]) {
            if (pos === seq.length - 1) {
                // completou a rodada
                const next = Math.floor(Math.random() * 4)
                const newSeq = [...seq, next]
                setSeq(newSeq); setPos(0); setScore(s => s + 1); setShowing(true)
                setTimeout(() => setShowing(false), 600 + newSeq.length * 80)
                if ((score + 1) % 3 === 0) rewardOnWin('simon')
            } else {
                setPos(p => p + 1)
            }
        } else {
            lose('simon'); start()
        }
    }


    return (
        <View style={s.wrap}>
            <Text style={s.title}>Memória Sonora</Text>
            <Text>Repita a sequência. Pontos: {score}</Text>
            <View style={s.grid}>
                {pads.map(p => (
                    <Pressable key={p.id} disabled={showing} onPress={() => press(p.id)} style={[s.pad, { backgroundColor: p.color, opacity: showing ? (seq[pos] === p.id ? .9 : .5) : 1 }]}>
                        <Text style={s.padTxt}>{p.label}</Text>
                    </Pressable>
                ))}
            </View>
        </View>
    )
}


const s = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: Colors.bg, padding: 16, alignItems: 'center' },
    title: { fontSize: 24, fontWeight: '800', color: Colors.text, marginBottom: 10 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 16, width: '100%', justifyContent: 'space-between' },
    pad: { width: '48%', aspectRatio: 1, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
    padTxt: { fontSize: 24, fontWeight: '900' }
})