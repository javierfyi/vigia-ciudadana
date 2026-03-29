import { NextResponse } from "next/server"
import { z } from "zod"
import { analyzeConstructionImage } from "@/lib/vision/analyze"

const analisisSchema = z.object({
  imageUrl: z.string().url(),
  reporteId: z.string(),
})

export async function POST(request: Request) {
  const body = await request.json()
  const parsed = analisisSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Datos inválidos", details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  const result = await analyzeConstructionImage(parsed.data.imageUrl)

  return NextResponse.json({
    reporteId: parsed.data.reporteId,
    ...result,
  })
}
