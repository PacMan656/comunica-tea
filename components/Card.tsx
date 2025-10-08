import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Colors } from '../constants/theme/colors';


export default function Card({ children, color }: { children: React.ReactNode; color?: string }) {
return <View style={[s.card, color && { backgroundColor: color }]}>{children}</View>
}


const s = StyleSheet.create({
card: { backgroundColor: Colors.card, borderRadius: 16, padding: 16, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 8, elevation: 2 }
})