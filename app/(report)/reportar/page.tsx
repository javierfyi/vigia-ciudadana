"use client"

import { useState } from "react"
import {
  Camera,
  ChevronLeft,
  MapPin,
  Send,
  Upload,
  X,
} from "lucide-react"
import Link from "next/link"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export default function ReportarPage() {
  const [descripcion, setDescripcion] = useState("")
  const [file, setFile] = useState<File | null>(null)

  return (
    <AppShell>
      <div className="flex h-full flex-col animate-page-enter">
        {/* Header */}
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
              <Link href="/">
                <ChevronLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-lg font-semibold">Nuevo reporte</h1>
              <p className="text-sm text-muted-foreground">
                Reporta el estado de una obra pública
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="mx-auto max-w-lg px-4 py-6">
            {/* Photo upload */}
            <div>
              <label className="text-sm font-medium">Fotografía</label>
              <p className="text-xs text-muted-foreground">
                Toma o sube una foto del estado actual de la obra
              </p>
              <div className="mt-2">
                {file ? (
                  <div className="relative rounded-lg border border-border bg-muted p-4">
                    <div className="flex items-center gap-3">
                      <Camera className="h-5 w-5 text-muted-foreground" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm">{file.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {(file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => setFile(null)}
                      >
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed border-border py-8 text-muted-foreground transition-colors hover:border-foreground/20 hover:bg-muted/50">
                    <Upload className="h-5 w-5" />
                    <span className="text-sm">
                      Arrastra una imagen o haz clic para seleccionar
                    </span>
                    <span className="text-xs">PNG, JPG hasta 10MB</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        setFile(e.target.files?.[0] ?? null)
                      }
                    />
                  </label>
                )}
              </div>
            </div>

            <Separator className="my-6" />

            {/* Location */}
            <div>
              <label className="text-sm font-medium">Ubicación</label>
              <p className="text-xs text-muted-foreground">
                Selecciona la ubicación en el mapa o usa tu ubicación actual
              </p>
              <div className="mt-2 flex h-48 items-center justify-center rounded-lg border border-border bg-muted">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  <span className="text-xs">
                    Haz clic para seleccionar ubicación
                  </span>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="mt-2 w-full text-xs"
              >
                <MapPin className="mr-1 h-3 w-3" />
                Usar mi ubicación actual
              </Button>
            </div>

            <Separator className="my-6" />

            {/* Description */}
            <div>
              <label className="text-sm font-medium">Descripción</label>
              <p className="text-xs text-muted-foreground">
                Describe lo que observas (mín. 10 caracteres)
              </p>
              <textarea
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                placeholder="Describe el estado de la obra, posibles irregularidades, falta de avance, problemas de calidad..."
                className="mt-2 w-full resize-none rounded-md border border-border bg-muted/50 px-3 py-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-ring focus:ring-1 focus:ring-ring"
                rows={4}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                {descripcion.length}/2000 caracteres
              </p>
            </div>

            <Separator className="my-6" />

            {/* Info notice */}
            <div className="rounded-md border border-border bg-muted/50 px-4 py-3">
              <p className="text-xs text-muted-foreground leading-relaxed">
                Tu reporte será enviado de forma{" "}
                <span className="font-medium text-foreground">anónima</span>.
                La información se usará exclusivamente para monitorear el avance
                y calidad de obras públicas.
              </p>
            </div>

            {/* Submit */}
            <Button
              className="mt-6 w-full"
              disabled={descripcion.length < 10}
            >
              <Send className="mr-2 h-4 w-4" />
              Enviar reporte
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
