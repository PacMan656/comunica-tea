import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import React from 'react'
import { Colors } from '../constants/theme/colors'
import { AppProvider } from '../store/AppContext'


export default function RootLayout() {
return (
<AppProvider>
<StatusBar style="dark" />
<Stack screenOptions={{ headerStyle: { backgroundColor: Colors.bg }, headerTitleStyle: { color: Colors.text }, contentStyle: { backgroundColor: Colors.bg } }}>
<Stack.Screen name="index" options={{ headerShown: false }} />
<Stack.Screen name="mode" options={{ title: 'Quem vai usar?' }} />
<Stack.Screen name="categories" options={{ title: 'Categorias' }} />
<Stack.Screen name="game/[category]" options={{ title: 'Jogo' }} />
<Stack.Screen name="reward" options={{ headerShown: false }} />
<Stack.Screen name="settings" options={{ title: 'Configurações' }} />
<Stack.Screen name="parents/pin" options={{ title: 'Acesso Restrito' }} />
<Stack.Screen name="parents/dashboard" options={{ title: 'Painel de Controle' }} />
<Stack.Screen name="parents/item-form" options={{ title: 'Item' }} />
</Stack>
</AppProvider>
)
}