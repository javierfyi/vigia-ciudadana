"use client"

import { useState } from "react"
import {
  Building2,
  MapPin,
  AlertTriangle,
  TrendingUp,
  Camera,
  ChevronRight,
  Search,
  ArrowRight,
} from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { ConstructionMap } from "@/components/map/construction-map"
import { MapSidebar } from "@/components/map/map-sidebar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  MOCK_OBRAS,
  MOCK_REPORTES,
  ESTADO_LABELS,
  ESTADO_VARIANT,
  formatCurrency,
} from "@/lib/mock-data"

export default function HomePage() {
  const [selectedObra, setSelectedObra] = useState<string | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const stats = [
    {
      label: "Obras monitoreadas",
      value: MOCK_OBRAS.length.toString(),
      icon: Building2,
      trend: "+3 este mes",
    },
    {
      label: "Reportes ciudadanos",
      value: MOCK_REPORTES.length.toString(),
      icon: Camera,
      trend: "+2 esta semana",
    },
    {
      label: "Anomalías detectadas",
      value: MOCK_REPORTES.filter((r) => r.anomalias).length.toString(),
      icon: AlertTriangle,
      trend: "4 pendientes",
    },
    {
      label: "Inversión total",
      value: formatCurrency(
        MOCK_OBRAS.reduce((sum, o) => sum + o.presupuesto, 0)
      ),
      icon: TrendingUp,
      trend: "8 contratos",
    },
  ]

  const selected = MOCK_OBRAS.find((o) => o.id === selectedObra)

  return (
    <AppShell>
      <div className="flex h-full flex-col">
        {/* Stats bar */}
        <div className="border-b border-border bg-card">
          <div className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4 animate-stagger">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-3 bg-card px-4 py-3"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-muted">
                  <stat.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs text-muted-foreground">
                    {stat.label}
                  </p>
                  <p className="text-sm font-semibold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Map area */}
        <div className="relative flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <MapSidebar
            open={sidebarOpen}
            onToggle={() => setSidebarOpen(!sidebarOpen)}
            obras={MOCK_OBRAS}
            selectedId={selectedObra}
            onSelect={setSelectedObra}
          />

          {/* Map */}
          <div className="flex-1">
            <ConstructionMap
              obras={MOCK_OBRAS}
              onMarkerClick={setSelectedObra}
            />
          </div>

          {/* Obra detail overlay (mobile-friendly) */}
          {selected && (
            <div className="absolute bottom-0 left-0 right-0 z-20 animate-fade-in border-t border-border bg-card/95 backdrop-blur-sm p-4 md:bottom-4 md:left-auto md:right-4 md:top-auto md:w-80 md:rounded-lg md:border md:shadow-lg">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium leading-tight">
                    {selected.titulo}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    <MapPin className="mr-1 inline h-3 w-3" />
                    {selected.municipio}, {selected.entidadFederativa}
                  </p>
                </div>
                <Badge variant={ESTADO_VARIANT[selected.estado]}>
                  {ESTADO_LABELS[selected.estado]}
                </Badge>
              </div>

              <div className="mt-3 flex items-center gap-3 text-xs text-muted-foreground">
                <span>{formatCurrency(selected.presupuesto)}</span>
                <span>·</span>
                <span>{selected.avance}% avance</span>
              </div>

              {/* Progress bar */}
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-foreground/60 transition-[width] duration-300 [transition-timing-function:var(--ease-out)]"
                  style={{ width: `${selected.avance}%` }}
                />
              </div>

              <div className="mt-3 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 text-xs">
                  Ver detalles
                  <ChevronRight className="ml-1 h-3 w-3" />
                </Button>
                <Button size="sm" className="flex-1 text-xs">
                  <Camera className="mr-1 h-3 w-3" />
                  Reportar
                </Button>
              </div>

              <button
                onClick={() => setSelectedObra(null)}
                className="absolute right-2 top-2 rounded-sm p-1 text-muted-foreground hover:text-foreground transition-colors duration-100"
              >
                ✕
              </button>
            </div>
          )}

          {/* FAB for mobile */}
          <Button
            size="lg"
            className="fixed bottom-6 right-6 z-30 h-12 rounded-full shadow-lg md:hidden"
          >
            <Camera className="mr-2 h-4 w-4" />
            Reportar
          </Button>
        </div>
      </div>
    </AppShell>
  )
}
