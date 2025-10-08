import { useRouter } from 'expo-router'
import React, { useEffect } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Colors } from '../constants/theme/colors'
import { Type } from '../constants/theme/typography'


export default function Splash() {
const router = useRouter()
useEffect(() => { const t = setTimeout(() => router.replace('/mode'), 1200); return () => clearTimeout(t) }, [])
return (
<View style={s.wrap}>
<View style={s.logo}><Text style={{ fontSize: 54 }}>💬🧩</Text></View>
<Text style={[Type.h1, { color: Colors.text }]}>ComunicaTEA</Text>
</View>
)
}
const s = StyleSheet.create({ wrap: { flex:1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center' }, logo: { marginBottom: 16 } })