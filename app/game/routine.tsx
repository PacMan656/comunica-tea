import React, { useMemo, useState } from 'react'
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native'
import { Colors } from '../../constants/theme/colors'
import { lose, rewardOnWin } from '../../store/progress'


const templates = [
['Acordar', 'Escovar dentes', 'Tomar café', 'Ir à escola'],
['Almoçar', 'Lavar as mãos', 'Brincar 15 min', 'Guardar os brinquedos'],
['Tomar banho', 'Vestir pijama', 'Ler história', 'Dormir']
]


export default function Routine(){
const goal = useMemo(()=> templates[Math.floor(Math.random()*templates.length)], [])
const [cards, setCards] = useState(()=> shuffle(goal))
const [selected, setSelected] = useState<number | null>(null)
const [tries, setTries] = useState(0)


function shuffle<T>(arr: T[]): T[]{
const a = [...arr]
for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]] }
return a
}


const swap = (i:number) => {
if (selected===null) { setSelected(i); return }
if (selected===i) { setSelected(null); return }
const c=[...cards]; [c[selected], c[i]] = [c[i], c[selected]]
setCards(c); setSelected(null); setTries(t=>t+1)
// verifica
if (c.every((v,idx)=> v===goal[idx])) rewardOnWin('routine')
else if (tries>10) lose('routine')
}


return (
<View style={s.wrap}>
<Text style={s.title}>Sequência de Rotina</Text>
<Text style={s.sub}>Toque em 2 cartões para trocar de posição</Text>
<FlatList data={cards} keyExtractor={(x,i)=>x+'-'+i}
contentContainerStyle={{ gap: 10, padding: 16 }}
renderItem={({item, index}) => (
<Pressable onPress={()=>swap(index)} style={[s.card, selected===index && s.cardSel]}>
<Text style={s.cardTxt}>{index+1}. {item}</Text>
</Pressable>
)}
/>
</View>
)
}


const s = StyleSheet.create({
wrap:{ flex:1, backgroundColor: Colors.bg },
title:{ fontSize:24, fontWeight:'800', color: Colors.text, margin:16 },
sub:{ color:'#666', marginHorizontal:16 },
card:{ backgroundColor: Colors.card, borderRadius: 14, padding: 14, marginHorizontal:16, shadowColor:'#000', shadowOpacity:.06, shadowRadius:6, elevation:1 },
cardSel:{ borderWidth:2, borderColor: Colors.accentBlue },
cardTxt:{ fontSize:18 }
})