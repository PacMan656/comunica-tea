// store/types.ts
export type Category = {
id: string
name: string
color: string
icon?: string
}


export type Item = {
id: string
name: string
categoryId: string
imageUri?: string
audioUri?: string // gravação do NOME
audioPhraseUri?: string // gravação da FRASE ("Eu quero X")
}


export type Settings = {
music: boolean
sfx: boolean
}