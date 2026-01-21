"use client"

import { BurgerImg } from "./BurgerImg"
import { containerConfig} from "./containerConfig"
import { useAllBurgers, useBurgersByFilter } from "@/utils/queries_tanstack"
import { UseCtxFilter } from "@/contexts/Context"


export const BurgerArea = () => {

    const { filter } =  UseCtxFilter()

    const filteredBurgers = useBurgersByFilter(filter)
    const burgers = useAllBurgers()

    const data = filter !== 'all'? filteredBurgers.data : burgers.data

    return (
        <div className="bg-[#141414]">
            <div className={containerConfig}>
                <div className="grid grid-cols-3 auto-rows-auto gap-5 py-10">
                        {data && (
                            <>
                                {data.map(burger => (
                                    <BurgerImg key={burger.id} src="/assets/burgers/burger1.png" name={burger.name} category={burger.category} price={burger.price} promotion={burger.promotion}/>
                                ))}
                            </>
                    )}
                </div>
            </div>
        </div>
    )
}