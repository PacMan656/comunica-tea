import { Category, Item } from './types'


export const defaultCategories: Category[] = [
{ id: 'food', name: 'Comidas', color: '#FFDAB9', icon: '🍎' },
{ id: 'toys', name: 'Brinquedos', color: '#B0E0E6', icon: '🧸' },
{ id: 'actions', name: 'Ações', color: '#98FB98', icon: '🏃' }
]


export const defaultItems: Item[] = [
{ id: 'apple', name: 'Maçã', categoryId: 'food' },
{ id: 'juice', name: 'Suco', categoryId: 'food' },
{ id: 'ball', name: 'Bola', categoryId: 'toys' },
{ id: 'teddy', name: 'Ursinho', categoryId: 'toys' },
{ id: 'run', name: 'Correr', categoryId: 'actions' }
]