import { useRouter } from 'expo-router'
import React from 'react'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import Icon from '../components/Icon'
import { Colors } from '../constants/theme/colors'
import { useApp } from '../store/AppContext'


export default function Categories() {
const { categories } = useApp()
const router = useRouter()
return (
<View style={s.wrap}>
<Text style={s.title}>O que vamos aprender agora?</Text>
<FlatList
data={[...categories, { id:'add', name:'Adicionar', color: Colors.thistle, icon:'+' } as any]}
numColumns={2}
columnWrapperStyle={{ gap: 16 }}
contentContainerStyle={{ gap: 16, padding: 16 }}
keyExtractor={(c:any) => c.id}
renderItem={({ item }: any) => (
<Pressable onPress={() => item.id==='add'? router.push('/parents/pin') : router.push(`/game/${item.id}`)} style={({ pressed }) => [s.card, { backgroundColor: item.color }, pressed && { opacity:.95 }]}>
<Icon glyph={item.icon} />
<Text style={s.cardTxt}>{item.name}</Text>
</Pressable>
)}
/>
</View>
)
}
const s = StyleSheet.create({
wrap:{ flex:1, backgroundColor: Colors.bg },
title:{ fontSize:24, fontWeight:'700', color: Colors.text, margin:16 },
card:{ flex:1, minHeight:140, borderRadius:15, alignItems:'center', justifyContent:'center', padding:10, shadowColor:'#000', shadowOpacity:.08, shadowRadius:8, elevation:2 },
cardTxt:{ fontSize:20, fontWeight:'700', color: Colors.text, marginTop:8 }
})