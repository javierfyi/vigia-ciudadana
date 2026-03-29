import type { ObraMarker } from "@/types"

export const MOCK_OBRAS: (ObraMarker & {
  municipio: string
  entidadFederativa: string
  presupuesto: number
  avance: number
  fechaInicio: string
  estado: string
  tipo: string
  proveedor: string
})[] = [
  {
    id: "obra-1",
    titulo: "Ampliación Boulevard Colosio Tramo II",
    tipo: "CARRETERA",
    estado: "EN_PROCESO",
    latitud: 20.6597,
    longitud: -103.3496,
    municipio: "Guadalajara",
    entidadFederativa: "Jalisco",
    presupuesto: 145_000_000,
    avance: 67,
    fechaInicio: "2025-03-15",
    proveedor: "Constructora IDEAL S.A. de C.V.",
  },
  {
    id: "obra-2",
    titulo: "Hospital General de Zona No. 89 IMSS",
    tipo: "HOSPITAL",
    estado: "EN_PROCESO",
    latitud: 20.7214,
    longitud: -103.388,
    municipio: "Zapopan",
    entidadFederativa: "Jalisco",
    presupuesto: 890_000_000,
    avance: 34,
    fechaInicio: "2024-11-01",
    proveedor: "ICA Construcción S.A. de C.V.",
  },
  {
    id: "obra-3",
    titulo: "Rehabilitación Parque Morelos",
    tipo: "ESPACIO_PUBLICO",
    estado: "TERMINADA",
    latitud: 20.6737,
    longitud: -103.3365,
    municipio: "Guadalajara",
    entidadFederativa: "Jalisco",
    presupuesto: 28_500_000,
    avance: 100,
    fechaInicio: "2025-01-10",
    proveedor: "Urbaniza GDL S.A. de C.V.",
  },
  {
    id: "obra-4",
    titulo: "Línea 4 Tren Ligero - Estación Tlaquepaque",
    tipo: "CARRETERA",
    estado: "EN_PROCESO",
    latitud: 20.6411,
    longitud: -103.3139,
    municipio: "San Pedro Tlaquepaque",
    entidadFederativa: "Jalisco",
    presupuesto: 2_340_000_000,
    avance: 12,
    fechaInicio: "2025-06-01",
    proveedor: "Grupo Hermes S.A. de C.V.",
  },
  {
    id: "obra-5",
    titulo: "Escuela Primaria Federal Benito Juárez",
    tipo: "ESCUELA",
    estado: "SUSPENDIDA",
    latitud: 20.5234,
    longitud: -103.4567,
    municipio: "Tlajomulco de Zúñiga",
    entidadFederativa: "Jalisco",
    presupuesto: 12_300_000,
    avance: 45,
    fechaInicio: "2025-02-20",
    proveedor: "Edificaciones del Bajío S.A. de C.V.",
  },
  {
    id: "obra-6",
    titulo: "Red de Agua Potable Col. Las Juntas",
    tipo: "AGUA_POTABLE",
    estado: "EN_PROCESO",
    latitud: 20.6982,
    longitud: -103.4123,
    municipio: "Zapopan",
    entidadFederativa: "Jalisco",
    presupuesto: 56_700_000,
    avance: 78,
    fechaInicio: "2024-09-15",
    proveedor: "SIAPA Proyectos S.A. de C.V.",
  },
  {
    id: "obra-7",
    titulo: "Puente Vehicular Av. Patria - Periférico",
    tipo: "PUENTE",
    estado: "PLANEACION",
    latitud: 20.7089,
    longitud: -103.3756,
    municipio: "Zapopan",
    entidadFederativa: "Jalisco",
    presupuesto: 320_000_000,
    avance: 0,
    fechaInicio: "2026-01-15",
    proveedor: "Pending",
  },
  {
    id: "obra-8",
    titulo: "Centro de Salud Comunitario Tonalá",
    tipo: "EDIFICIO_PUBLICO",
    estado: "ABANDONADA",
    latitud: 20.6245,
    longitud: -103.2345,
    municipio: "Tonalá",
    entidadFederativa: "Jalisco",
    presupuesto: 18_900_000,
    avance: 23,
    fechaInicio: "2024-05-01",
    proveedor: "Construcciones del Valle S.A. de C.V.",
  },
]

export const MOCK_REPORTES = [
  {
    id: "rep-1",
    descripcion:
      "Se observan grietas en las columnas del puente en construcción. El acero de refuerzo está expuesto y presenta oxidación.",
    obraId: "obra-1",
    obraTitulo: "Ampliación Boulevard Colosio Tramo II",
    latitud: 20.6597,
    longitud: -103.3496,
    createdAt: "2026-03-15T10:30:00",
    fotoUrl: null,
    anomalias: true,
  },
  {
    id: "rep-2",
    descripcion:
      "La obra del hospital lleva 3 semanas sin actividad visible. No hay maquinaria ni trabajadores en el sitio.",
    obraId: "obra-2",
    obraTitulo: "Hospital General de Zona No. 89 IMSS",
    latitud: 20.7214,
    longitud: -103.388,
    createdAt: "2026-03-22T14:15:00",
    fotoUrl: null,
    anomalias: true,
  },
  {
    id: "rep-3",
    descripcion:
      "El parque se ve terminado y en buenas condiciones. Las áreas verdes están bien mantenidas.",
    obraId: "obra-3",
    obraTitulo: "Rehabilitación Parque Morelos",
    latitud: 20.6737,
    longitud: -103.3365,
    createdAt: "2026-03-28T09:00:00",
    fotoUrl: null,
    anomalias: false,
  },
  {
    id: "rep-4",
    descripcion:
      "Material de construcción abandonado en la banqueta obstruyendo el paso peatonal desde hace semanas.",
    obraId: "obra-5",
    obraTitulo: "Escuela Primaria Federal Benito Juárez",
    latitud: 20.5234,
    longitud: -103.4567,
    createdAt: "2026-03-10T16:45:00",
    fotoUrl: null,
    anomalias: true,
  },
  {
    id: "rep-5",
    descripcion:
      "Fugas de agua en la zona donde se instaló la nueva tubería. El pavimento se está hundiendo.",
    obraId: "obra-6",
    obraTitulo: "Red de Agua Potable Col. Las Juntas",
    latitud: 20.6982,
    longitud: -103.4123,
    createdAt: "2026-03-25T11:20:00",
    fotoUrl: null,
    anomalias: true,
  },
]

export const ESTADO_LABELS: Record<string, string> = {
  PLANEACION: "Planeación",
  EN_PROCESO: "En proceso",
  SUSPENDIDA: "Suspendida",
  TERMINADA: "Terminada",
  ABANDONADA: "Abandonada",
}

export const TIPO_LABELS: Record<string, string> = {
  CARRETERA: "Carretera",
  PUENTE: "Puente",
  EDIFICIO_PUBLICO: "Edificio público",
  HOSPITAL: "Hospital",
  ESCUELA: "Escuela",
  AGUA_POTABLE: "Agua potable",
  DRENAJE: "Drenaje",
  ELECTRIFICACION: "Electrificación",
  VIVIENDA: "Vivienda",
  ESPACIO_PUBLICO: "Espacio público",
  OTRO: "Otro",
}

export const ESTADO_VARIANT: Record<
  string,
  "success" | "warning" | "info" | "destructive" | "secondary"
> = {
  PLANEACION: "info",
  EN_PROCESO: "warning",
  SUSPENDIDA: "destructive",
  TERMINADA: "success",
  ABANDONADA: "destructive",
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}
