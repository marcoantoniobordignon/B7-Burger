import { containerConfig } from "./containerConfig"
import clsx from "clsx"
import { calistoga, inter } from "./containerConfig"

export const HeroArea = () => {
    return (
        <div className="bg-[#141414] pt-10">
            <div id="container" className={containerConfig}>
                <div className="flex">
                    <div id="leftside" className="w-1/2">
                        <h1 className={clsx(calistoga.className, "text-4xl")}>O Hamburguer <br />mais delicioso.😋</h1>
                        <p className={clsx(inter.className, "my-10")}>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Blanditiis rerum reprehenderit labore ullam perspiciatis sint aut consectetur ipsam a perferendis.</p>
                        <a href="/pedidos">
                            <button className={clsx(inter.className, "text-xl bg-[#FE6A0F] py-3 px-14 rounded-md font-medium")}>Fazer pedido</button>
                        </a>
                    </div>
                    <div id="rightside" className="flex w-1/2 justify-center">
                        <img className="block w-auto h-125 "  src="/assets/img/heroBurger.png" alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}