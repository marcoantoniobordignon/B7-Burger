import { prisma } from "@/lib/prisma"
import { schemaCreateClient } from "@/utils/zod"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  
  try {
    const body = await request.json()

    const result = schemaCreateClient.safeParse(body)

    if(result.success) {
      const newClient = await prisma.client.create({
        data: result.data
      })

      return NextResponse.json({
        message: "Perfeito. O cliente foi criado com sucesso!",
        client: newClient
      }, {status: 201},
    )} 

    return NextResponse.json({message: "Os dados enviados não estão corretos. Verifique-os."})

    } catch(error) {
      return NextResponse.json({error}, {status: 500})
    } 
}
