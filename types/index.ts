export interface MapViewState {
  longitude: number
  latitude: number
  zoom: number
}

export interface ObraMarker {
  id: string
  titulo: string
  tipo: string
  estado: string
  latitud: number
  longitud: number
}

export interface ReporteForm {
  descripcion: string
  foto: File | null
  latitud: number
  longitud: number
  obraId?: string
}

export const MEXICO_CENTER: MapViewState = {
  longitude: -102.5528,
  latitude: 23.6345,
  zoom: 5,
}
