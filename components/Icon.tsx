import React from 'react';
import { Text } from 'react-native';
export default function Icon({ glyph, size=48 }: { glyph?: string; size?: number }) {
return <Text style={{ fontSize: size }}>{glyph ?? '🔷'}</Text>
}