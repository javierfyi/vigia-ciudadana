"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import {
  Building2,
  Camera,
  FileText,
  Map,
  Search,
  Users,
} from "lucide-react"

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"

export function CommandMenu() {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const runCommand = useCallback(
    (command: () => void) => {
      setOpen(false)
      command()
    },
    []
  )

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Buscar obras, reportes, proveedores..." />
      <CommandList>
        <CommandEmpty>No se encontraron resultados.</CommandEmpty>
        <CommandGroup heading="Navegación">
          <CommandItem
            onSelect={() => runCommand(() => router.push("/"))}
          >
            <Map className="mr-2" />
            Mapa de obras
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push("/obras"))}
          >
            <Building2 className="mr-2" />
            Explorar obras públicas
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push("/reportes"))}
          >
            <FileText className="mr-2" />
            Ver reportes ciudadanos
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push("/reportar"))}
          >
            <Camera className="mr-2" />
            Crear nuevo reporte
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Acciones rápidas">
          <CommandItem
            onSelect={() => runCommand(() => router.push("/proveedores"))}
          >
            <Users className="mr-2" />
            Buscar proveedores
          </CommandItem>
          <CommandItem>
            <Search className="mr-2" />
            Buscar por municipio...
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
