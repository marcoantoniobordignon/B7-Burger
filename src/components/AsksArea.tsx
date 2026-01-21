import clsx from "clsx";
import { calistoga, containerConfig } from "./containerConfig";

export const AsksArea = () => {



  return (
    <div className="bg-orange-400 min-h-130">
        <div className={containerConfig}>
            <h1 className={clsx(calistoga.className, "text-4xl")}>Seus pedidos</h1>
        </div>

    </div>
  );
};