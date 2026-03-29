"use client"

import { useState } from "react"
import { PanelLeftClose, PanelLeft, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

interface SidebarPanelProps {
  children?: React.ReactNode
}

export function SidebarPanel({ children }: SidebarPanelProps) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div
      className={`absolute left-0 top-0 z-10 h-full bg-white/95 backdrop-blur-sm shadow-lg transition-all duration-300 dark:bg-neutral-950/95 ${
        collapsed ? "w-12" : "w-96"
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between p-3">
          {!collapsed && (
            <h1 className="text-lg font-bold text-neutral-900 dark:text-neutral-50">
              Vigia Ciudadana
            </h1>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? "Expandir panel" : "Colapsar panel"}
          >
            {collapsed ? (
              <PanelLeft className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </Button>
        </div>

        {!collapsed && (
          <>
            <div className="px-3 pb-3">
              <div className="flex items-center gap-2 rounded-md border border-neutral-200 bg-neutral-50 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900">
                <Search className="h-4 w-4 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Buscar obra pública..."
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-neutral-400"
                />
              </div>
            </div>

            <Separator />

            <div className="flex-1 overflow-y-auto p-3">
              {children ?? (
                <p className="text-sm text-neutral-500">
                  Selecciona una obra en el mapa o busca por nombre para ver
                  detalles.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
