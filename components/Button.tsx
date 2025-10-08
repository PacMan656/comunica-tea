import React from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { Colors } from '../constants/theme/colors';
import { Type } from '../constants/theme/typography';


export default function Button({ title, onPress, style }: { title: string; onPress?: () => void; style?: ViewStyle }) {
return (
<Pressable onPress={onPress} style={({ pressed }) => [s.btn, style, pressed && { opacity: 0.9 }]}>
<Text style={s.txt}>{title}</Text>
</Pressable>
)
}


const s = StyleSheet.create({
btn: { backgroundColor: Colors.accentBlue, paddingVertical: 14, paddingHorizontal: 20, borderRadius: 20, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 6, elevation: 2 },
txt: { ...Type.button, color: Colors.white }
})