import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Colors } from '../constants/theme/colors';


export default function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
return (
<Pressable onPress={() => onChange(!value)} style={[s.wrap, value && { backgroundColor: Colors.accentGreen }]}>
<View style={[s.knob, value && { alignSelf: 'flex-end' }]} />
</Pressable>
)
}


const s = StyleSheet.create({
wrap: { width: 56, height: 32, borderRadius: 16, backgroundColor: '#ccc', padding: 4 },
knob: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'white' }
})