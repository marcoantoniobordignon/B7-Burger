import { containerConfig } from "./containerConfig"
import { calistoga, inter } from "./containerConfig"
import { clsx } from "clsx"

export const Header = () => {
    return (
        <div className="bg-[#141414]">
            <div id="container" className={containerConfig}>
                <header className="flex items-center justify-between py-7 text-white">
                    <div id="leftside" className="flex items-center flex-1">
                        <div id="logo" className={clsx(calistoga.className, "text-4xl")}><a className="flex items-center" href="/">B7<span className="inline-block w-2.5 h-2.5 rounded-full bg-[#FE6A0F]"></span>Burger</a></div>
                        <nav className={clsx(inter.className, "ml-15")}>
                            <ul className="flex justify-around">
                                <li><a href="">Início</a></li>
                                <li className="ml-5"><a href="">Burgers</a></li>
                                <li className="ml-5"><a href="">Serviços</a></li>
                                <li className="ml-5"><a href="">Contato</a></li>
                            </ul>
                        </nav>
                    </div>
                    <div id="rightside" className="ml-20 flex-1">
                        <a className="flex flex-1 justify-end" href="/pedidos"><button className="border rounded-md py-2 px-11 border-white">Fazer pedido</button></a>
                    </div>
                </header>
            </div>
        </div>
    )
}