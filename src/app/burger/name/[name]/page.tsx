"use client"
"use client"

import { useBurgerByClicking } from "@/utils/queries_tanstack";
import { useParams } from "next/navigation";

export default function Page() {

  const params = useParams();
  const nameParams = params.name as string;
  const name = nameParams ? decodeURIComponent(nameParams) : ""

  const { data, isLoading } = useBurgerByClicking(name);
  let dataBurger = data?.[0];

  if (!name) return (
    <div>
        Carregando o nome do hamburguer...
    </div>
  );

  if(isLoading) return (
    <div>
        Carregando o hamburguer...
    </div>
  );

  return (

    <div className="flex justify-center mt-20">
      <div className="flip-card w-100 h-120">
        <div className="flip-card-inner relative w-full h-full">
          
          {/* FRONT */}
          <div className="flip-card-front flex items-center justify-center bg-[#1f1f1f] absolute inset-0 rounded-xl">
            <img
              className="w-full object-cover rounded-xl"
              src="/assets/burgers/burger1.png"
              alt={name}
            />
          </div>

          {/* BACK */}
          <div className="flip-card-back absolute inset-0 bg-[#1f1f1f] text-white rounded-xl p-6 flex flex-col justify-center items-center">
            <h1 className="text-3xl font-bold">{dataBurger?.name}</h1>
            <h2 className="text-xl mt-3">Preço: R$ {dataBurger?.price}</h2>
            <h2 className="text-xl">Categoria: {dataBurger?.category}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

