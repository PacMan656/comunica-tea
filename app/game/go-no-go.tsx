import React, { useEffect, useRef, useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Colors } from '../../constants/theme/colors'
import { lose, rewardOnWin } from '../../store/progress'

const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min


type Stim = { color: 'green' | 'red', id: number }


export default function GoNoGo() {
    const [stim, setStim] = useState<Stim>({ color: 'green', id: 0 })
    const [score, setScore] = useState(0)
    const [miss, setMiss] = useState(0)
    const [running, setRunning] = useState(false)
    const timer = useRef<NodeJS.Timeout | null>(null)


    const speed = Math.max(600 - score * 10, 250) // acelera
    const probNoGo = Math.min(0.15 + score * 0.01, 0.45)


    useEffect(() => {
        if (!running) return
        nextStim()
        return () => { if (timer.current) clearTimeout(timer.current) }
    }, [running])


    const nextStim = () => {
        const isNoGo = Math.random() < probNoGo
        const s: Stim = { color: isNoGo ? 'red' : 'green', id: rand(1, 1e9) }
        setStim(s)
        timer.current = setTimeout(() => {
            // se era Go e não clicou, conta como erro
            if (s.color === 'green') setMiss(m => m + 1)
            if (running) nextStim()
        }, speed)
    }


    useEffect(() => {
        if (miss >= 3) {
            setRunning(false)
            lose('gng')
        }
    }, [miss])


    const onPress = () => {
        if (stim.color === 'green') {
            setScore(s => s + 1); nextStim()
            if ((score + 1) % 10 === 0) rewardOnWin('gng') // reforço a cada 10 acertos
        } else {
            // clicou em No-Go: errou
            setMiss(m => m + 1)
        }
    }


    return (
        <View style={s.wrap}>
            <Text style={s.title}>Atenção Ninja</Text>
            <Text style={s.subtitle}>Toque apenas quando estiver VERDE</Text>


            <Pressable onPress={running ? onPress : () => setRunning(true)}
                style={[s.stim, { backgroundColor: stim.color === 'green' ? '#7CFC00' : '#FF6347' }]}>
                <Text style={s.stimTxt}>{running ? (stim.color === 'green' ? 'TOCAR' : 'NÃO!') : 'INICIAR'}</Text>
            </Pressable>


            <View style={s.stats}>
                <Text>Pontos: {score}</Text>
                <Text>Erros: {miss} / 3</Text>
                <Text>Velocidade: {speed}ms</Text>
            </View>
        </View>
    )
}


const s = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center', gap: 10 },
    title: { fontSize: 24, fontWeight: '800', color: Colors.text },
    subtitle: { color: '#666' },
    stim: { width: 220, height: 220, borderRadius: 110, alignItems: 'center', justifyContent: 'center', marginVertical: 12 },
    stimTxt: { fontSize: 24, fontWeight: '900', color: '#222' },
    stats: { flexDirection: 'row', gap: 20 }
})