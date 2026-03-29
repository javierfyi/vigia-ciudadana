"use client"

import { Building, ExternalLink, FileText, Users } from "lucide-react"
import { AppShell } from "@/components/app-shell"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { formatCurrency } from "@/lib/mock-data"

const MOCK_PROVEEDORES = [
  {
    id: "prov-1",
    nombre: "Constructora IDEAL S.A. de C.V.",
    rfc: "CID-040723-GH4",
    contratos: 3,
    montoTotal: 287_000_000,
    obrasActivas: 2,
  },
  {
    id: "prov-2",
    nombre: "ICA Construcción S.A. de C.V.",
    rfc: "ICO-980415-KL2",
    contratos: 1,
    montoTotal: 890_000_000,
    obrasActivas: 1,
  },
  {
    id: "prov-3",
    nombre: "Urbaniza GDL S.A. de C.V.",
    rfc: "UGD-110302-MN8",
    contratos: 2,
    montoTotal: 45_200_000,
    obrasActivas: 0,
  },
  {
    id: "prov-4",
    nombre: "Grupo Hermes S.A. de C.V.",
    rfc: "GHE-950610-PQ6",
    contratos: 1,
    montoTotal: 2_340_000_000,
    obrasActivas: 1,
  },
  {
    id: "prov-5",
    nombre: "Edificaciones del Bajío S.A. de C.V.",
    rfc: "EDB-070825-RS1",
    contratos: 2,
    montoTotal: 31_500_000,
    obrasActivas: 1,
  },
  {
    id: "prov-6",
    nombre: "SIAPA Proyectos S.A. de C.V.",
    rfc: "SPR-130412-TU5",
    contratos: 1,
    montoTotal: 56_700_000,
    obrasActivas: 1,
  },
]

export default function ProveedoresPage() {
  return (
    <AppShell>
      <div className="flex h-full flex-col animate-page-enter">
        <div className="border-b border-border px-6 py-4">
          <h1 className="text-lg font-semibold">Proveedores</h1>
          <p className="text-sm text-muted-foreground">
            {MOCK_PROVEEDORES.length} empresas con contratos de obra pública
          </p>
        </div>

        <div className="flex-1 overflow-auto">
          {/* Desktop table */}
          <table className="hidden w-full md:table">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="px-6 py-2.5 font-medium">Empresa</th>
                <th className="px-4 py-2.5 font-medium">RFC</th>
                <th className="px-4 py-2.5 font-medium">Contratos</th>
                <th className="px-4 py-2.5 font-medium">Monto total</th>
                <th className="px-4 py-2.5 font-medium">Obras activas</th>
              </tr>
            </thead>
            <tbody>
              {MOCK_PROVEEDORES.map((prov) => (
                <tr
                  key={prov.id}
                  className="border-b border-border transition-colors duration-150 hover:bg-accent/50 cursor-pointer"
                >
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted">
                        <Building className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                      <span className="text-sm font-medium">{prov.nombre}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {prov.rfc}
                  </td>
                  <td className="px-4 py-3 text-sm tabular-nums">
                    {prov.contratos}
                  </td>
                  <td className="px-4 py-3 text-sm tabular-nums">
                    {formatCurrency(prov.montoTotal)}
                  </td>
                  <td className="px-4 py-3">
                    {prov.obrasActivas > 0 ? (
                      <Badge variant="info">{prov.obrasActivas} activas</Badge>
                    ) : (
                      <Badge variant="secondary">Sin activas</Badge>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Mobile cards */}
          <div className="flex flex-col gap-px bg-border md:hidden">
            {MOCK_PROVEEDORES.map((prov) => (
              <div
                key={prov.id}
                className="bg-card px-4 py-3 transition-colors hover:bg-accent/50 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted">
                    <Building className="h-3.5 w-3.5 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{prov.nombre}</p>
                    <p className="font-mono text-xs text-muted-foreground">
                      {prov.rfc}
                    </p>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{prov.contratos} contratos</span>
                  <span>·</span>
                  <span>{formatCurrency(prov.montoTotal)}</span>
                  <span className="ml-auto">
                    {prov.obrasActivas > 0 ? (
                      <Badge variant="info">{prov.obrasActivas} activas</Badge>
                    ) : (
                      <Badge variant="secondary">Sin activas</Badge>
                    )}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  )
}
