// app/parents/item-form.tsx
import React, { useState } from 'react'
import { Alert, FlatList, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import Button from '../../components/Button'
import { Colors } from '../../constants/theme/colors'
import { useApp } from '../../store/AppContext'
import { pickImage } from '../../utils/imagens'
import { play, recordAudio } from '../../utils/music'


export default function ItemForm() {
const { categories, addItem } = useApp()
const [name, setName] = useState('')
const [categoryId, setCategoryId] = useState<string | undefined>(categories[0]?.id)
const [imageUri, setImageUri] = useState<string | undefined>()
const [audioUri, setAudioUri] = useState<string | undefined>() // nome
const [audioPhraseUri, setAudioPhraseUri] = useState<string | undefined>() // frase


const save = async () => {
if (!name || !categoryId) return Alert.alert('Preencha nome e categoria')
const id = name.toLowerCase().replace(/\s+/g,'-') + '-' + Math.random().toString(36).slice(2,6)
await addItem({ id, name, categoryId, imageUri, audioUri, audioPhraseUri })
Alert.alert('Item salvo')
}


return (
<View style={s.wrap}>
<Text style={s.title}>ADICIONAR/EDITAR ITEM</Text>


<Pressable onPress={async () => setImageUri(await pickImage())} style={s.imageBox}>
{imageUri ? <Image source={{ uri: imageUri }} style={{ width:'100%', height:'100%', borderRadius: 12 }} /> : <Text style={{ color:'#666' }}>Tirar ou Escolher Foto</Text>}
</Pressable>


<View style={{ gap: 8 }}>
<Text>Nome do Item</Text>
<TextInput placeholder='Nome do Item' value={name} onChangeText={setName} style={s.input} />
</View>


<View style={{ gap: 8 }}>
<Text>Categoria</Text>
<FlatList horizontal data={categories} keyExtractor={c=>c.id} contentContainerStyle={{ gap: 8 }} renderItem={({ item }) => (
<Pressable onPress={() => setCategoryId(item.id)} style={[s.cat, categoryId===item.id && { borderColor: Colors.accentBlue }]}>
<Text>{item.name}</Text>
</Pressable>
)} />
</View>


<View style={{ flexDirection:'row', gap: 10, flexWrap:'wrap' }}>
<Button title='Gravar nome' onPress={async () => setAudioUri(await recordAudio(2500))} />
<Button title='Ouvir nome' onPress={() => play(audioUri)} />
<Button title='Gravar frase' onPress={async () => setAudioPhraseUri(await recordAudio(3000))} />
<Button title='Ouvir frase' onPress={() => play(audioPhraseUri)} />
</View>


<Button title='SALVAR ITEM' onPress={save} style={{ marginTop: 16 }} />
</View>
)
}


const s = StyleSheet.create({
wrap:{ flex:1, backgroundColor: Colors.bg, padding: 16 },
title:{ fontSize:24, fontWeight:'700', color: Colors.text, textAlign:'center', marginBottom: 12 },
imageBox:{ height: 200, borderWidth: 2, borderStyle:'dashed', borderColor: '#cfd8dc', borderRadius: 12, alignItems:'center', justifyContent:'center', marginBottom: 12, backgroundColor: '#fff' },
input:{ backgroundColor: '#fff', borderWidth:1, borderColor: '#e0e0e0', borderRadius: 8, padding: 10 },
cat:{ paddingVertical:8, paddingHorizontal:12, borderWidth:2, borderColor: '#eee', borderRadius: 12, backgroundColor: '#fff' }
})