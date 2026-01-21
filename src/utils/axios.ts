import { BurgerAddType, BurgerFilterType, BurgerUpdateType } from '@/types/BurgerTypes'
import { Burger } from '@prisma/client'
import axios from 'axios'
export const api = axios.create({
    baseURL:'http://localhost:3000/api/'
})

export async function getAllBurgers(): Promise<Burger[]> {
    const result = await api.get('/burger')
    return result.data
}

export async function getBurgersByFilter(filter: string): Promise<Burger[]> {
    if (filter === 'all') return getAllBurgers()

    const result = await api.get(`/burger?${filter}`)
    return result.data
}

export async function addBurger(data: BurgerAddType) {
    const result = await api.post('/burger', data)
    return result.data
}

export async function updateBurgerByFilter(filter: string, data: BurgerUpdateType) {
    const result = await api.put(`/burger?${filter}`, data)
    return result.data
}

export async function deleteBurgerById(id: number) {
    const result = await api.delete(`/burger/${id}`)
    return result.data
}