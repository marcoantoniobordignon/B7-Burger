import { containerConfig } from "./containerConfig"
import { calistoga, inter } from "./containerConfig"
import clsx from "clsx"

export const Footer = () => {
    return (
        <div className="w-full bg-[#1F1F1F]">
            <div className={clsx(containerConfig, "flex justify-between py-15")}>
                <div id="logo" className={clsx(calistoga.className, "text-4xl")}><a className="flex items-center" href="/">B7<span className="inline-block w-2.5 h-2.5 rounded-full bg-[#FE6A0F]"></span>Burger</a></div>
                <div className={clsx(inter.className, "text-[#676767]")}>powered by B7Web</div>
            </div>
        </div>
    )
}