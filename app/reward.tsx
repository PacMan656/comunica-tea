import { useRouter } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import Button from '../components/Button'
import { Colors } from '../constants/theme/colors'


export default function Reward() {
const router = useRouter()
return (
<View style={s.wrap}>
<Text style={s.title}>PARABÉNS!</Text>
<Text style={s.anim}>✨ 🎉 ✨ 🎊 ✨</Text>
<Button title="Jogar de Novo" onPress={() => router.replace('/categories')} />
</View>
)
}
const s = StyleSheet.create({
wrap: { flex:1, backgroundColor: Colors.bg, alignItems:'center', justifyContent:'center', padding: 16 },
title: { fontSize: 48, fontWeight:'900', color: Colors.text, marginBottom: 12 },
anim: { fontSize: 28, marginBottom: 20 }
})