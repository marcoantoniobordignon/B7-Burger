import { useMutation } from "@tanstack/react-query"
import { customQueryClient } from "./queryClient"
import { addBurger, deleteBurgerById, updateBurgerByName } from "./axios"
import { BurgerUpdateType } from "@/types/BurgerTypes"

export const useAddBurger = () => {
    return useMutation({
        mutationFn: addBurger,
        onSuccess: () => customQueryClient.invalidateQueries({queryKey: ['burgers']})
    })
}

export const useUpdateBurger = (name: string, data: BurgerUpdateType) => {
    return useMutation({
        mutationFn: () => updateBurgerByName(name, data),
        onSuccess: () => customQueryClient.invalidateQueries({queryKey: ['burgers', name]})
    })
}
export const useDeleteBurger = (id: number) => {
    return useMutation({
        mutationFn: () => deleteBurgerById(id),
        onSuccess: () => customQueryClient.invalidateQueries({queryKey: ['burgers']})
    })
}