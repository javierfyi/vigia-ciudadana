import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma/client"

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const municipio = searchParams.get("municipio")
  const estado = searchParams.get("estado")

  const obras = await prisma.obraPublica.findMany({
    where: {
      ...(municipio && { municipio }),
      ...(estado && { estado: estado as never }),
    },
    select: {
      id: true,
      titulo: true,
      tipo: true,
      estado: true,
      latitud: true,
      longitud: true,
      municipio: true,
      entidadFederativa: true,
    },
    take: 100,
  })

  return NextResponse.json(obras)
}
