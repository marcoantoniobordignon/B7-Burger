import { prisma } from "@/lib/prisma"
import { schemaUpdateClient } from "@/utils/zod"
import { NextResponse } from "next/server"

export async function PUT(request: Request, context: {params: { id:number }}) {

  const { id } = await context.params
  
  try {
  const body = await request.json()
  const result = schemaUpdateClient.safeParse(body)

  if(!result.success) {
    return NextResponse.json({message: "Os dados inseridos estão incorretos."})
  }

  const updatedClient = await prisma.client.update({
      where: {
        id
      },
      data: result.data
    })

  return NextResponse.json({message: "Cliente atualizado com sucesso.", client: updatedClient}, {status: 200})

  } catch (error) {
    return NextResponse.json({error}, {status: 500})
  }

}

export async function DELETE(request: Request, context: {params: {id: number}}) {

  const { id } = await context.params
  const clientID = Number(id)

  try {

    const deletedClient = await prisma.client.delete({
      where: {
        id: clientID
      }
    })

    return NextResponse.json({message: "O cliente foi deletado com sucesso."}, {status: 200})

  } catch(error) {
    return NextResponse.json({error}, {status: 500})
  }

}