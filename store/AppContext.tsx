// store/AppContext.tsx
import AsyncStorage from '@react-native-async-storage/async-storage'
import * as SecureStore from 'expo-secure-store'
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultCategories, defaultItems } from './data'
import { Category, Item, Settings } from './types'


const CATS_KEY = 'cats'
const ITEMS_KEY = 'items'
const SETTINGS_KEY = 'settings'
const PIN_KEY = 'pin'


export type AppState = {
categories: Category[]
items: Item[]
settings: Settings
pinSet: boolean
setPin: (pin: string) => Promise<void>
checkPin: (pin: string) => Promise<boolean>
addCategory: (c: Category) => Promise<void>
addItem: (i: Item) => Promise<void>
updateItem: (i: Item) => Promise<void>
removeItem: (id: string) => Promise<void>
setSettings: (s: Partial<Settings>) => Promise<void>
}


const defaultSettings: Settings = { music: true, sfx: true }


const AppCtx = createContext<AppState | null>(null)
export const useApp = () => {
const ctx = useContext(AppCtx)
if (!ctx) throw new Error('useApp must be used within AppProvider')
return ctx
}


export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
const [categories, setCategories] = useState<Category[]>([])
const [items, setItems] = useState<Item[]>([])
const [settings, setSettingsState] = useState<Settings>(defaultSettings)
const [pinSet, setPinSet] = useState(false)


useEffect(() => {
(async () => {
const cats = await AsyncStorage.getItem(CATS_KEY)
const its = await AsyncStorage.getItem(ITEMS_KEY)
const st = await AsyncStorage.getItem(SETTINGS_KEY)
const pin = await SecureStore.getItemAsync(PIN_KEY)
setCategories(cats ? JSON.parse(cats) : defaultCategories)
setItems(its ? JSON.parse(its) : defaultItems)
setSettingsState(st ? JSON.parse(st) : defaultSettings)
setPinSet(!!pin)
})()
}, [])


const persist = async () => {
await AsyncStorage.setItem(CATS_KEY, JSON.stringify(categories))
await AsyncStorage.setItem(ITEMS_KEY, JSON.stringify(items))
await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}


useEffect(() => { persist() }, [categories, items, settings])


const value: AppState = useMemo(() => ({
categories, items, settings, pinSet,
setPin: async (pin: string) => { await SecureStore.setItemAsync(PIN_KEY, pin); setPinSet(true) },
checkPin: async (pin: string) => (await SecureStore.getItemAsync(PIN_KEY)) === pin,
addCategory: async (c) => setCategories(prev => [...prev, c]),
addItem: async (i) => setItems(prev => [...prev, i]),
updateItem: async (i) => setItems(prev => prev.map(x => x.id === i.id ? i : x)),
removeItem: async (id) => setItems(prev => prev.filter(x => x.id !== id)),
setSettings: async (s) => setSettingsState(prev => ({ ...prev, ...s }))
}), [categories, items, settings, pinSet])


return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>
}