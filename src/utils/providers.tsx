"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { ReactNode } from "react";
import { customQueryClient } from "./queryClient";

export function Providers({children}: {children: ReactNode}) { 

    const queryClient = customQueryClient

    return (
        <QueryClientProvider  client={queryClient}>
            {children}
            <ReactQueryDevtools initialIsOpen={false}/>
        </QueryClientProvider>
    )
}