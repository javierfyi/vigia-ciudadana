"use client"

import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  FileText,
  MapPin,
} from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MOCK_REPORTES } from "@/lib/mock-data"

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("es-MX", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  if (days === 0) return "Hoy"
  if (days === 1) return "Ayer"
  if (days < 7) return `Hace ${days} días`
  if (days < 30) return `Hace ${Math.floor(days / 7)} semanas`
  return `Hace ${Math.floor(days / 30)} meses`
}

export default function ReportesPage() {
  return (
    <AppShell>
      <div className="flex h-full flex-col animate-page-enter">
        <div className="border-b border-border px-6 py-4">
          <h1 className="text-lg font-semibold">Reportes ciudadanos</h1>
          <p className="text-sm text-muted-foreground">
            {MOCK_REPORTES.length} reportes enviados por ciudadanos
          </p>
        </div>

        <div className="flex-1 overflow-auto">
          <div className="mx-auto max-w-3xl px-4 py-4">
            {MOCK_REPORTES.map((reporte, i) => (
              <div key={reporte.id}>
                <div className="flex gap-3 py-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted">
                    {reporte.anomalias ? (
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                    ) : (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium">
                          {reporte.obraTitulo}
                        </p>
                        <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {formatDate(reporte.createdAt)}
                          </span>
                          <span>·</span>
                          <span>{timeAgo(reporte.createdAt)}</span>
                        </div>
                      </div>
                      {reporte.anomalias ? (
                        <Badge variant="warning">Anomalía</Badge>
                      ) : (
                        <Badge variant="success">Normal</Badge>
                      )}
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {reporte.descripcion}
                    </p>

                    <p className="mt-2 text-xs text-muted-foreground">
                      <MapPin className="mr-1 inline h-3 w-3" />
                      {reporte.latitud.toFixed(4)}, {reporte.longitud.toFixed(4)}
                      <span className="ml-2">· Reporte anónimo</span>
                    </p>
                  </div>
                </div>
                {i < MOCK_REPORTES.length - 1 && <Separator />}
              </div>
            ))}
          </div>

          {MOCK_REPORTES.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <FileText className="h-8 w-8 text-muted-foreground/50" />
              <p className="mt-3 text-sm font-medium">
                No hay reportes aún
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Sé el primero en reportar el estado de una obra pública
              </p>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
