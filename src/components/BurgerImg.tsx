"use client"

import { burgerArea, burgerAreaInfo } from "./containerConfig"
import { calistoga, inter } from "./containerConfig"
import { BurgerImgType } from "@/types/BurgerTypes"
import clsx from "clsx"
import Link from 'next/link'

export const BurgerImg = ({ src, name, category, price, promotion}: BurgerImgType) => {

    return (
        <>
            <Link href={`/burger/name/${name}`} className={burgerArea}>
                <div className="relative w-1/1 p-8">
                {promotion && (
                    <span className="absolute top-8 left-7 py-2 px-3.5 rounded-md bg-[#FE6A0F] ">Promoção</span>
                )}
                    <img className="block w-1/1" src={src}/>
                </div>
                <div className={burgerAreaInfo}>
                    <h1 className={clsx(inter.className, "text-2xl")}>{category}</h1>
                    <h2 className={clsx(calistoga.className, "my-1 text-2xl")}>{name}</h2>
                    <p className={clsx(inter.className, "text-[#FE6A0F] text-2xl")}>R$ {price}</p>
                </div>        
            </Link>
        </>
    )
}