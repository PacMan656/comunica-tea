import { useRouter } from 'expo-router'
import React, { useState } from 'react'
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native'
import Button from '../../components/Button'
import { Colors } from '../../constants/theme/colors'
import { useApp } from '../../store/AppContext'


export default function Pin() {
const { checkPin, setPin, pinSet } = useApp()
const [pin, setPinLocal] = useState('')
const router = useRouter()


const proceed = async () => {
if (!pinSet) {
if (pin.length !== 4) return Alert.alert('Defina um PIN de 4 dígitos')
await setPin(pin)
router.replace('/parents/dashboard')
} else {
const ok = await checkPin(pin)
if (ok) router.replace('/parents/dashboard')
else Alert.alert('PIN incorreto')
}
}
return (
<View style={s.wrap}>
<Text style={s.title}>ACESSO RESTRITO.</Text>
<Text style={s.sub}>Digite o PIN de 4 dígitos para continuar.</Text>
<TextInput value={pin} onChangeText={setPinLocal} keyboardType='number-pad' maxLength={4} style={s.input} secureTextEntry/>
<Button title={pinSet? 'Entrar' : 'Definir PIN'} onPress={proceed} />
</View>
)
}
const s = StyleSheet.create({
wrap:{ flex:1, backgroundColor: Colors.bg, padding: 16, alignItems:'center', justifyContent:'center' },
title:{ fontSize:24, fontWeight:'700', color: Colors.text },
sub:{ fontSize:16, color:'#666', marginVertical:8 },
input:{ width:160, borderWidth:1, borderColor: Colors.steel, borderRadius:8, textAlign:'center', fontSize:24, paddingVertical:8, marginVertical:12, backgroundColor: Colors.white }
})