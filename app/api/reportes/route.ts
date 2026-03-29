import { NextResponse } from "next/server"
import { z } from "zod"
import { prisma } from "@/lib/prisma/client"

const reporteSchema = z.object({
  descripcion: z.string().min(10).max(2000),
  fotoUrl: z.string().url().optional(),
  latitud: z.number().min(14.5).max(32.72),
  longitud: z.number().min(-118.4).max(-86.7),
  obraId: z.string().optional(),
})

export async function POST(request: Request) {
  const body = await request.json()
  const parsed = reporteSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos", details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const reporte = await prisma.reporteCiudadano.create({
    data: {
      descripcion: parsed.data.descripcion,
      fotoUrl: parsed.data.fotoUrl,
      latitud: parsed.data.latitud,
      longitud: parsed.data.longitud,
      obraId: parsed.data.obraId,
      anonimo: true,
    },
  })

  return NextResponse.json(reporte, { status: 201 })
}
