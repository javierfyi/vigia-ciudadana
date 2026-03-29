"use client"

import { useState } from "react"
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  ESTADO_LABELS,
  ESTADO_VARIANT,
  TIPO_LABELS,
  formatCurrency,
} from "@/lib/mock-data"

interface ObraItem {
  id: string
  titulo: string
  tipo: string
  estado: string
  municipio: string
  entidadFederativa: string
  presupuesto: number
  avance: number
}

interface MapSidebarProps {
  open: boolean
  onToggle: () => void
  obras: ObraItem[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export function MapSidebar({
  open,
  onToggle,
  obras,
  selectedId,
  onSelect,
}: MapSidebarProps) {
  const [search, setSearch] = useState("")

  const filtered = obras.filter(
    (o) =>
      o.titulo.toLowerCase().includes(search.toLowerCase()) ||
      o.municipio.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div
      className={cn(
        "relative z-10 hidden border-r border-border bg-card transition-[width] duration-200 [transition-timing-function:var(--ease-in-out)] md:flex md:flex-col",
        open ? "w-80" : "w-0"
      )}
    >
      {open && (
        <>
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold">Obras públicas</h2>
            </div>
            <span className="text-xs text-muted-foreground">
              {filtered.length} resultados
            </span>
          </div>

          <div className="px-3 pb-3">
            <div className="flex items-center gap-2 rounded-md border border-border bg-muted/50 px-2.5 py-1.5">
              <Search className="h-3.5 w-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Filtrar obras..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-xs outline-none placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <Separator />

          <ScrollArea className="flex-1">
            <div className="flex flex-col">
              {filtered.map((obra) => (
                <button
                  key={obra.id}
                  onClick={() => onSelect(obra.id)}
                  className={cn(
                    "flex flex-col gap-1.5 border-b border-border px-4 py-3 text-left transition-colors duration-150 hover:bg-accent/50",
                    selectedId === obra.id && "bg-accent"
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-medium leading-tight">
                      {obra.titulo}
                    </p>
                    <Badge
                      variant={ESTADO_VARIANT[obra.estado]}
                      className="shrink-0"
                    >
                      {ESTADO_LABELS[obra.estado]}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 shrink-0" />
                    <span>{obra.municipio}</span>
                    <span>·</span>
                    <span>{TIPO_LABELS[obra.tipo] ?? obra.tipo}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-foreground/40 transition-[width] duration-200 [transition-timing-function:var(--ease-out)]"
                        style={{ width: `${obra.avance}%` }}
                      />
                    </div>
                    <span className="text-xs tabular-nums text-muted-foreground">
                      {obra.avance}%
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </ScrollArea>
        </>
      )}

      {/* Toggle button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-1/2 z-20 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-card shadow-sm transition-colors duration-100 hover:bg-accent cursor-pointer"
      >
        {open ? (
          <ChevronLeft className="h-3 w-3" />
        ) : (
          <ChevronRight className="h-3 w-3" />
        )}
      </button>
    </div>
  )
}
