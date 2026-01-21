export type BurgerImgType = {
    src: string,
    name: string,
    category?: string,
    price?: number,
    description?: string,
    promotion?: boolean
}

export type BurgerAddType = {
    name: string,
    category: string,
    price: number,
    description?: string,
    promotion: boolean
}

export type BurgerUpdateType = {
    name?: string,
    category?: string,
    price?: number,
    description?: string,
    promotion?: boolean
}

export type BurgerFilterType = {
    name?: string
    category?: string
    minPrice?: number
    maxPrice?: number
    promotion?: boolean
    sort?: string
    order?: "asc" | "desc"
}