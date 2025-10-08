import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../../constants/theme/colors';
import { rewardOnWin } from '../../store/progress';

export default function Breathe() {
    const [phase, setPhase] = useState<'in' | 'hold' | 'out'>('in')
    const [running, setRunning] = useState(false)
    const [cycles, setCycles] = useState(0)
    const scale = useRef(new Animated.Value(1)).current


    const inMs = 4000, holdMs = 2000, outMs = 4000


    useEffect(() => {
        if (!running) return; let t: NodeJS.Timeout
        const run = async () => {
            await Haptics.selectionAsync()
            setPhase('in')
            Animated.timing(scale, { toValue: 1.3, duration: inMs, useNativeDriver: true }).start()
            t = setTimeout(async () => {
                setPhase('hold')
                Animated.timing(scale, { toValue: 1.32, duration: holdMs, useNativeDriver: true }).start()
                t = setTimeout(async () => {
                    setPhase('out')
                    Animated.timing(scale, { toValue: 1.0, duration: outMs, useNativeDriver: true }).start()
                    t = setTimeout(() => {
                        setCycles(c => c + 1)
                    }, outMs)
                }, holdMs)
            }, inMs)
        }
        run()
        return () => clearTimeout(t)
    }, [running, cycles])


    useEffect(() => {
        if (cycles > 0 && cycles % 4 === 0) {
            // a cada 4 ciclos, concede uma "vitória" simples
            rewardOnWin('breathe')
        }
    }, [cycles])


    const label = phase === 'in' ? 'Inspira' : phase === 'hold' ? 'Segura' : 'Solta'


    return (
        <View style={s.wrap}>
            <Text style={s.title}>Respira Comigo</Text>
            <Animated.View style={[s.circle, { transform: [{ scale }] }]} />
            <Text style={s.phase}>{label}</Text>
            <Text style={s.counter}>Ciclos: {cycles}</Text>
            <Pressable onPress={() => setRunning(r => !r)} style={s.btn}>
                <Text style={s.btnTxt}>{running ? 'Pausar' : 'Iniciar'}</Text>
            </Pressable>
        </View>
    )
}


const s = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center', gap: 12 },
    title: { fontSize: 24, fontWeight: '800', color: Colors.text },
    circle: { width: 200, height: 200, borderRadius: 100, backgroundColor: Colors.powderBlue },
    phase: { fontSize: 28, fontWeight: '700', color: Colors.text },
    counter: { color: '#666' },
    btn: { backgroundColor: Colors.accentGreen, paddingVertical: 12, paddingHorizontal: 20, borderRadius: 12, marginTop: 8 },
    btnTxt: { color: 'white', fontWeight: '700' }
})