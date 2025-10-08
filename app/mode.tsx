import { useRouter } from 'expo-router'
import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Colors } from '../constants/theme/colors'
import { Type } from '../constants/theme/typography'


export default function Mode() {
const router = useRouter()
return (
<View style={s.wrap}>
<Text style={[Type.title, { color: Colors.text, marginBottom: 24 }]}>QUEM VAI USAR O APP?</Text>
<Pressable onPress={() => router.push('/categories')} style={({ pressed }) => [s.btn, { backgroundColor: Colors.powderBlue }, pressed && { opacity: .9 }]}>
<Text style={{ fontSize: 50 }}>👦</Text>
<Text style={s.btnTxt}>MODO CRIANÇA</Text>
</Pressable>
<Pressable onPress={() => router.push('/parents/pin')} style={({ pressed }) => [s.btn, { backgroundColor: Colors.paleGreen }, pressed && { opacity: .9 }]}>
<Text style={{ fontSize: 50 }}>🔒</Text>
<Text style={s.btnTxt}>ÁREA DOS PAIS</Text>
</Pressable>
</View>
)
}
const s = StyleSheet.create({
wrap:{ flex:1, backgroundColor: Colors.bg, padding: 20, alignItems:'center', justifyContent:'center' },
btn:{ width:'92%', borderRadius:20, padding:20, alignItems:'center', marginVertical:12, shadowColor:'#000', shadowOpacity:.1, shadowRadius:6, elevation:2 },
btnTxt:{ fontSize:28, fontWeight:'700', color: Colors.text, marginTop:6 }
})