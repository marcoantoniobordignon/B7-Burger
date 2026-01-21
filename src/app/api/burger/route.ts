import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { schemaCreateBurger, schemaUpdateBurger } from "@/utils/zod";

export async function GET(request: Request) {

  const { searchParams } = new URL(request.url)
  const name = searchParams.get("name")
  const category = searchParams.get("category")
  const minPrice = searchParams.get("minPrice")
  const maxPrice = searchParams.get("maxPrice")
  const promotion = searchParams.get("promotion")
  const sortParam = searchParams.get("sort")
  const sort: string = sortParam ? sortParam : "name"
  const orderParam = searchParams.get("order")
  const order: "asc" | "desc" = orderParam === "desc" ? 'desc' : "asc"

  const page = searchParams.get("page")
  const limit = searchParams.get("limit")
  const skip = (page && limit) ? (Number(page) - 1) * Number(limit) : 0

    try {
        const burgers = await prisma.burger.findMany({
          where: {
            name: name ? name : undefined,
            category: category ? category : undefined,
            promotion: promotion ? true : undefined,
            price: {
              gte: minPrice ? Number(minPrice) : undefined,
              lte: maxPrice ? Number(maxPrice) : undefined
            }
          },
          orderBy: {
            [sort]: order
          },
          skip,
          take: limit ? Number(limit) : undefined,
        })

        return NextResponse.json(burgers, {status: 200})
    } catch(err) {
        return NextResponse.json({err}, {status: 500})
    }
}

export async function POST(request: Request) {
  
  try {
    const body = await request.json()

    const result = schemaCreateBurger.safeParse(body)

    if(result.success) {
      const newBurger = await prisma.burger.create({
        data: result.data
      })

      return NextResponse.json({
        message: "Perfeito. O hamburger foi criado com sucesso!",
        burger: newBurger
      }, {status: 201}
    )} 

    return NextResponse.json({message: "Os dados enviados não estão corretos. Verifique-os."})

    } catch(error) {
      return NextResponse.json({error}, {status: 500})
    } 
}

export async function DELETE(request: Request, context: { params: { id: number } }) {
    try {
        const deletedBurgerById = await prisma.burger.delete({
            where: {
                id: 1
            }
        })
        return NextResponse.json({message: "Hamurger deletado com sucesso."}, {status: 200})
    } catch(err) {
        return NextResponse.json({err}, {status: 500})
    }
}

export async function PUT(request: Request, context: {params: { name:string }}) {

  const { name } = await context.params
  
  try {
  const body = await request.json()
  const result = schemaUpdateBurger.safeParse(body)

  if(!result.success) {
    return NextResponse.json({message: "Os dados inseridos estão incorretos."})
  }

  const updatedBurger = await prisma.burger.updateMany({
      where: {
        name: name
      },
      data: result.data
    })

  return NextResponse.json({message: "Hamburger atualizado com sucesso."}, {status: 200})

  } catch (error) {
    return NextResponse.json({error}, {status: 500})
  }

}