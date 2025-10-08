// app/game/[category].tsx
import { useLocalSearchParams, useRouter } from 'expo-router'
import React, { useMemo, useState } from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { Colors } from '../../constants/theme/colors'
import { useApp } from '../../store/AppContext'
import { sayItem, sayPhraseWant } from '../../utils/music'


export default function Game() {
    const { category } = useLocalSearchParams<{ category: string }>()
    const { items } = useApp() as { items: { id: string; name: string; categoryId: string; imageUri?: string; audioUri?: string; }[] }
    const router = useRouter()


    const options = useMemo(() => items.filter(i => i.categoryId === category).slice(0, 4), [items, category]) as { id: string; name: string; imageUri?: string; audioUri?: string; audioPhraseUri?: string; }[]
    const [selected, setSelected] = useState<string | undefined>()
    const [correctIdx] = useState(() => Math.floor(Math.random() * Math.max(1, options.length)))
    const correct = options[correctIdx]


    const onChoose = async (id: string) => {
        setSelected(id)
        const chosen = options.find(i => i.id === id)
        if (chosen) await sayItem(chosen.name, chosen.audioUri)
    }


    const selectedItem = options.find(i => i.id === selected)


    return (
        <View style={s.wrap}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={s.question}>O que você quer comer?</Text>
                <Pressable onPress={() => sayPhraseWant('comer', undefined)}>
                    <Text style={{ fontSize: 20 }}>🔊</Text>
                </Pressable>
            </View>


            <View style={s.sentence}>
                <Text style={s.sentenceTxt}>Eu quero</Text>
                <View style={s.dropZone}>
                    {selectedItem && (
                        <Text style={{ fontSize: 28 }}>{selectedItem.name}</Text>
                    )}
                </View>
                {selectedItem && (
                    <Pressable onPress={() => sayPhraseWant(selectedItem.name, selectedItem.audioUri, selectedItem.audioPhraseUri)} style={s.speakBtn}>
                        <Text style={{ fontWeight: '700' }}>🔊 Ouvir frase</Text>
                    </Pressable>
                )}
            </View>


            <View style={s.feedback}>
                {selected && (
                    selected === correct.id ? (
                        <Text style={[s.fbTxt, { color: Colors.positive }]}>Muito bem! ✨</Text>
                    ) : (
                        <Text style={[s.fbTxt, { color: Colors.danger }]}>Tente de novo.</Text>
                    )
                )}
            </View>


            <View style={s.choices}>
                {options.map((opt) => (
                    <Pressable key={opt.id} onPress={() => {
                        onChoose(opt.id)
                        if (opt.id === correct.id) setTimeout(() => router.push('/reward'), 700)
                    }} onLongPress={() => sayItem(opt.name, opt.audioUri)}
                        style={({ pressed }) => [s.choice, (selected === opt.id && opt.id === correct.id) && s.choiceCorrect, pressed && { transform: [{ scale: .98 }] }]}>
                        <View style={s.choiceImg}>
                            {opt.imageUri ? <Image source={{ uri: opt.imageUri }} style={{ width: 56, height: 56, borderRadius: 8 }} /> : <Text style={{ fontSize: 40 }}>🖼️</Text>}
                        </View>
                        <Text style={s.choiceTxt}>{opt.name}</Text>
                    </Pressable>
                ))}
            </View>
        </View>
    )
}


const s = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: Colors.bg, padding: 16 },
    question: { fontSize: 26, fontWeight: '700', color: Colors.text, marginBottom: 12 },
    sentence: { paddingVertical: 8, gap: 8 },
    sentenceTxt: { fontSize: 24, color: Colors.text },
    dropZone: { borderWidth: 2, borderStyle: 'dashed', borderColor: Colors.steel, backgroundColor: Colors.white, borderRadius: 10, minHeight: 80, alignItems: 'center', justifyContent: 'center' },
    speakBtn: { alignSelf: 'flex-start', backgroundColor: '#fff', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: '#ddd' },
    feedback: { minHeight: 40, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
    fbTxt: { fontSize: 22, fontWeight: '700' },
    choices: { flexDirection: 'row', gap: 12, justifyContent: 'space-between', marginTop: 'auto', paddingBottom: 8 },
    choice: { flex: 1, backgroundColor: Colors.white, borderRadius: 12, padding: 10, alignItems: 'center', shadowColor: '#000', shadowOpacity: .08, shadowRadius: 6, elevation: 2 },
    choiceCorrect: { borderWidth: 2, borderColor: Colors.accentBlue },
    choiceImg: { width: 64, height: 64, backgroundColor: '#fff', borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
    choiceTxt: { fontSize: 14, color: Colors.text }
})