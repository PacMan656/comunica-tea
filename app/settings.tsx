import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import Toggle from '../components/Toggle'
import { Colors } from '../constants/theme/colors'
import { useApp } from '../store/AppContext'


export default function Settings() {
const { settings, setSettings } = useApp()
return (
<View style={s.wrap}>
<Text style={s.title}>CONFIGURAÇÕES</Text>


<View style={s.row}>
<Text style={s.rowTxt}>Música de fundo suave</Text>
<Toggle value={settings.music} onChange={(v)=>setSettings({ music:v })} />
</View>


<View style={s.row}>
<Text style={s.rowTxt}>Sons de feedback</Text>
<Toggle value={settings.sfx} onChange={(v)=>setSettings({ sfx:v })} />
</View>


</View>
)
}


const s = StyleSheet.create({
wrap:{ flex:1, backgroundColor: Colors.bg, padding: 16 },
title:{ fontSize:28, fontWeight:'700', color: Colors.text, marginBottom: 12 },
row:{ backgroundColor: Colors.card, borderRadius: 12, padding: 14, marginVertical: 6, flexDirection:'row', alignItems:'center', justifyContent:'space-between', shadowColor:'#000', shadowOpacity:.06, shadowRadius:6, elevation:1 },
rowTxt:{ fontSize: 18, color: Colors.text }
})