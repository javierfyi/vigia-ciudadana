"use client"

import { useState, useCallback } from "react"
import Map, { Marker, NavigationControl, GeolocateControl } from "react-map-gl"
import "mapbox-gl/dist/mapbox-gl.css"
import { MEXICO_CENTER, type MapViewState, type ObraMarker } from "@/types"
import { cn } from "@/lib/utils"

interface ConstructionMapProps {
  obras?: ObraMarker[]
  onMarkerClick?: (obraId: string) => void
  onMapClick?: (lat: number, lng: number) => void
  interactive?: boolean
  className?: string
}

const ESTADO_COLOR: Record<string, string> = {
  EN_PROCESO: "bg-amber-500",
  TERMINADA: "bg-emerald-500",
  SUSPENDIDA: "bg-red-500",
  ABANDONADA: "bg-red-700",
  PLANEACION: "bg-blue-500",
}

export function ConstructionMap({
  obras = [],
  onMarkerClick,
  onMapClick,
  interactive = true,
  className,
}: ConstructionMapProps) {
  const [viewState, setViewState] = useState<MapViewState>(MEXICO_CENTER)

  const handleClick = useCallback(
    (e: mapboxgl.MapLayerMouseEvent) => {
      if (onMapClick) {
        onMapClick(e.lngLat.lat, e.lngLat.lng)
      }
    },
    [onMapClick]
  )

  return (
    <div className={cn("h-full w-full", className)}>
      <Map
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        onClick={handleClick}
        style={{ width: "100%", height: "100%" }}
        mapStyle="mapbox://styles/mapbox/dark-v11"
        mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
        interactive={interactive}
      >
        <NavigationControl position="bottom-right" showCompass={false} />
        <GeolocateControl position="bottom-right" />
        {obras.map((obra) => (
          <Marker
            key={obra.id}
            latitude={obra.latitud}
            longitude={obra.longitud}
            onClick={(e) => {
              e.originalEvent.stopPropagation()
              onMarkerClick?.(obra.id)
            }}
          >
            <div
              className={cn(
                "h-3 w-3 rounded-full border-2 border-background shadow-md cursor-pointer transition-transform duration-150 [transition-timing-function:var(--ease-out)] hover:scale-[1.3]",
                ESTADO_COLOR[obra.estado] ?? "bg-neutral-500"
              )}
              title={obra.titulo}
            />
          </Marker>
        ))}
      </Map>
    </div>
  )
}
