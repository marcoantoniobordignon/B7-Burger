"use client"

import { useState } from "react"
import { containerConfig } from "./containerConfig"
import { UseCtxFilter } from "@/contexts/Context"

export const SearchArea = () => {

    const [searchInputContent, setSearchInputContent] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("")
    const { setFilter } = UseCtxFilter()

    const handleSearchBtn = () => {
        if (selectedCategory !== "" && searchInputContent !== "") {
            setFilter({
                name: searchInputContent,
                category: selectedCategory,
            })
        }
        else if (selectedCategory !== "" && searchInputContent === "") {
            setFilter({
                category: selectedCategory
            })
        }
        else if (selectedCategory === "" && searchInputContent !== "") {
            setFilter({
                name: searchInputContent
            })
        }
    }

    return (
        <div className="py-20 mt-[-50px] bg-[#1F1F1F] text-white">
            <div className={containerConfig}>
                <h1 className="text-4xl">Pesquise o seu <br />
                Hamburger favorito!</h1>
                <div className="flex mt-7">
                    <div id="input" className="flex flex-1 mr-5 bg-[#2B2B2B] py-2">
                        <span className="flex w-7 h-10.5 items-center justify-center"><img className= "w-4 h-4" src="/assets/img/searchIcon.png" alt="searchIcon" /></span>
                        <input type="text" className="w-1/1 py-2 text-xl outline-none" name="search" id="search" placeholder="Digite o nome do burger" value={searchInputContent} onChange={e => setSearchInputContent(e.target.value)}/>
                    </div>
                    <select name="selectSearch" id="selectSearch" defaultValue={"Tradicional"}
                    className="flex-1 pl-4 bg-[#2B2B2B] text-xl outline-none" onChange={e => setSelectedCategory(e.target.value)}>
                        <option value="Tradicional">Tradicional</option>
                        <option value="Gourmet">Gourmet</option>
                        <option value="Duplo">Duplo</option>
                        <option value="Triplo">Triplo</option>
                    </select>
                </div>
                <button id="searchBtn" className="block py-3 px-15 text-xl bg-[#FE6A0F] mt-7 mx-auto rounded-md text-shadow-2xs" onClick={handleSearchBtn}>Pesquisar</button>
            </div>

        </div>
    )
}