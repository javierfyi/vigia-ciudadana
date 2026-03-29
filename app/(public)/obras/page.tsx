"use client"

import { useState } from "react"
import {
  Building2,
  MapPin,
  Calendar,
  Search,
  Filter,
  ArrowUpDown,
} from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  MOCK_OBRAS,
  ESTADO_LABELS,
  ESTADO_VARIANT,
  TIPO_LABELS,
  formatCurrency,
} from "@/lib/mock-data"

export default function ObrasPage() {
  const [filter, setFilter] = useState("all")
  const [search, setSearch] = useState("")

  const filtered = MOCK_OBRAS.filter((obra) => {
    const matchesSearch =
      obra.titulo.toLowerCase().includes(search.toLowerCase()) ||
      obra.municipio.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === "all" || obra.estado === filter
    return matchesSearch && matchesFilter
  })

  return (
    <AppShell>
      <div className="flex h-full flex-col animate-page-enter">
        {/* Header */}
        <div className="border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-semibold">Obras públicas</h1>
              <p className="text-sm text-muted-foreground">
                {filtered.length} obras registradas en el sistema
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex flex-1 items-center gap-2 rounded-md border border-border bg-muted/50 px-3 py-1.5">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Buscar por nombre o municipio..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>

            <div className="flex items-center gap-2">
              <Tabs
                value={filter}
                onValueChange={setFilter}
                className="hidden lg:block"
              >
                <TabsList>
                  <TabsTrigger value="all" className="text-xs">
                    Todas
                  </TabsTrigger>
                  <TabsTrigger value="EN_PROCESO" className="text-xs">
                    En proceso
                  </TabsTrigger>
                  <TabsTrigger value="TERMINADA" className="text-xs">
                    Terminadas
                  </TabsTrigger>
                  <TabsTrigger value="SUSPENDIDA" className="text-xs">
                    Suspendidas
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden">
                    <Filter className="mr-1 h-3 w-3" />
                    Filtrar
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setFilter("all")}>
                    Todas
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter("EN_PROCESO")}>
                    En proceso
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter("TERMINADA")}>
                    Terminadas
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setFilter("SUSPENDIDA")}>
                    Suspendidas
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Button variant="outline" size="sm">
                <ArrowUpDown className="mr-1 h-3 w-3" />
                Ordenar
              </Button>
            </div>
          </div>
        </div>

        {/* Table (desktop) / Cards (mobile) */}
        <div className="flex-1 overflow-auto">
          {/* Desktop table */}
          <table className="hidden w-full md:table">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="px-6 py-2.5 font-medium">Obra</th>
                <th className="px-4 py-2.5 font-medium">Tipo</th>
                <th className="px-4 py-2.5 font-medium">Municipio</th>
                <th className="px-4 py-2.5 font-medium">Presupuesto</th>
                <th className="px-4 py-2.5 font-medium">Avance</th>
                <th className="px-4 py-2.5 font-medium">Estado</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((obra) => (
                <tr
                  key={obra.id}
                  className="border-b border-border transition-colors duration-150 hover:bg-accent/50 cursor-pointer"
                >
                  <td className="px-6 py-3">
                    <p className="text-sm font-medium">{obra.titulo}</p>
                    <p className="text-xs text-muted-foreground">
                      {obra.proveedor}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">
                    {TIPO_LABELS[obra.tipo] ?? obra.tipo}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-sm">
                      <MapPin className="h-3 w-3 text-muted-foreground" />
                      {obra.municipio}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm tabular-nums">
                    {formatCurrency(obra.presupuesto)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1 w-16 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-foreground/40"
                          style={{ width: `${obra.avance}%` }}
                        />
                      </div>
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {obra.avance}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={ESTADO_VARIANT[obra.estado]}>
                      {ESTADO_LABELS[obra.estado]}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile cards */}
          <div className="flex flex-col gap-px bg-border md:hidden">
            {filtered.map((obra) => (
              <div
                key={obra.id}
                className="bg-card px-4 py-3 transition-colors hover:bg-accent/50 cursor-pointer"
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
                <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {obra.municipio}
                  </span>
                  <span>{formatCurrency(obra.presupuesto)}</span>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-foreground/40"
                      style={{ width: `${obra.avance}%` }}
                    />
                  </div>
                  <span className="text-xs tabular-nums text-muted-foreground">
                    {obra.avance}%
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Building2 className="h-8 w-8 text-muted-foreground/50" />
              <p className="mt-3 text-sm font-medium">
                No se encontraron obras
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Intenta ajustar los filtros de búsqueda
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setSearch("")
                  setFilter("all")
                }}
              >
                Limpiar filtros
              </Button>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  )
}
