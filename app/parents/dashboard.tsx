import { useRouter } from 'expo-router'
import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Colors } from '../../constants/theme/colors'
import { useApp } from '../../store/AppContext'


export default function Dashboard() {
    const { items, categories } = useApp()
    const router = useRouter()
    return (
        <View style={s.wrap}>
            <Text style={s.title}>PAINEL DE CONTROLE</Text>


            <Pressable style={s.option} onPress={() => router.push('/parents/item-form')}>
                <Text style={s.optionTxt}>Gerenciar Itens e Categorias</Text>
            </Pressable>
            <Pressable style={s.option} onPress={() => router.push('/settings')}>
                <Text style={s.optionTxt}>Configurações do App</Text>
            </Pressable>


            <View style={{ marginTop: 16 }}>
                <Text style={{ fontWeight: '700', marginBottom: 6 }}>Resumo</Text>
                <Text>Categorias: {categories.length} • Itens: {items.length}</Text>
            </View>
        </View>
    )
}


const s = StyleSheet.create({
    wrap: { flex: 1, backgroundColor: Colors.bg, padding: 16 },
    title: { fontSize: 28, fontWeight: '700', color: Colors.text, marginBottom: 12 },
    option: { backgroundColor: Colors.card, padding: 14, borderRadius: 12, marginVertical: 6, shadowColor: '#000', shadowOpacity: .06, shadowRadius: 6, elevation: 1 },
    optionTxt: { fontSize: 18, color: Colors.text }
})