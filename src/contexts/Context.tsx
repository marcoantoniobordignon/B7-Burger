"use client"

import { BurgerFilterType } from "@/types/BurgerTypes"
import { createContext,ReactNode, useContext, useState } from "react"


type ContextFilterType = {
    filter: BurgerFilterType | 'all',
    setFilter: (filter:BurgerFilterType | 'all') => void
}

const ctxFilter = createContext<ContextFilterType | undefined>(undefined)

export const ContextFilter = ({children}: {children: ReactNode}) => {

    const [filter, setFilter] = useState<BurgerFilterType | 'all'>("all")

    return (
        <ctxFilter.Provider value={{filter, setFilter}}>
            {children}
        </ctxFilter.Provider>
    )
}

export const UseCtxFilter = () => {
    const ctx = useContext(ctxFilter)

     if (!ctx) {
        throw new Error("useFilter deve ser usado dentro de <FilterProvider>");
    }
  return ctx;
}