"use client"

import { useQuery } from "@tanstack/react-query";
import { getAllBurgers, getBurgersByFilter } from "./axios";

export const useAllBurgers = () => {
    const query = useQuery({
        queryKey: ['burgers', 'all'],
        queryFn: getAllBurgers,
    })
    return query
}

export const useBurgersByFilter = (filter: any) => {

    const params = new URLSearchParams(filter).toString();

    const query = useQuery({
        queryKey: ['burgers', 'filter', filter],
        queryFn: () => getBurgersByFilter(params),
        enabled: filter !== 'all'
    })
    return query
}

export const useBurgerByClicking = (name: string) => {
    const query = useQuery({
        queryKey: ['burgers', 'name', name],
        queryFn: () => getBurgersByFilter(`name=${name}`),
    })
    return query
}