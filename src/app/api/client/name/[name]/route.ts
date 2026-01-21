import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {schemaCreateClient } from "@/utils/zod";

export async function GET(
  request: Request,
  context: { params: { name: string } }
) {

  const { name } = await context.params;

  const client = await prisma.client.findMany({
    where: {
      name
    }
  })

  if (!client) {
    return NextResponse.json(
      { error: "Cliente não encontrado!" },
      { status: 404 }
    );
  }

  return NextResponse.json(client);
}