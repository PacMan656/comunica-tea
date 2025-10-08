import { useRouter } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { Colors } from '../../constants/theme/colors'
import { loadProgress } from '../../store/progress'


const games = [
    { id: 'breathe', title: 'Respira Comigo', emoji: '🌬️', route: '/games/breathe', skill: 'Autorregulação' },
    { id: 'gng', title: 'Atenção Ninja', emoji: '🟢🔴', route: '/games/go-no-go', skill: 'Atenção inibitória' },
    { id: 'routine', title: 'Sequência de Rotina', emoji: '🧩', route: '/games/routine', skill: 'Execução/Rotina' },
    { id: 'emotions', title: 'Emoções & Expressões', emoji: '🙂😟', route: '/games/emotions', skill: 'Socioemocional' },
    { id: 'simon', title: 'Memória Sonora', emoji: '🎶', route: '/games/simon', skill: 'Memória de trabalho' },
]


export default function GamesHub() {
    const router = useRouter()
    const [progress, setProgress] = useState<any>({})
    useEffect(() => { loadProgress().then(setProgress) }, [])


    return (
        <View style={s.wrap}>
            <Text style={s.title}>Jogos Educativos</Text>
            <FlatList data={games} keyExtractor={g => g.id}
                contentContainerStyle={{ gap: 12, padding: 16 }}
                renderItem={({ item }) => (
                    <Pressable onPress={() => router.push(item.route as any)} style={({ pressed }) => [s.card, pressed && { opacity: .95 }]}>
                        <Text style={{ fontSize: 36 }}>{item.emoji}</Text>
                        <View style={{ flex: 1 }}>
                            <Text style={s.cardTitle}>{item.title}</Text>
                            <Text style={s.cardSub}>{item.skill} • Nível {(progress[item.id]?.level ?? 1)}</Text>
                        </View>
                    </Pressable>
                )}
            />
        </View>
    )
}


const s = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: Colors.bg },
    title: { fontSize: 28, fontWeight: '800', color: Colors.text, margin: 16 },
    card: { backgroundColor: Colors.card, borderRadius: 14, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, shadowColor: '#000', shadowOpacity: .06, shadowRadius: 6, elevation: 1 },
    cardTitle: { fontSize: 18, fontWeight: '700', color: Colors.text },
    cardSub: { color: '#666' }
})