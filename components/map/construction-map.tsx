"use client"

import { useState, useCallback } from "react"
import Map, { Marker, NavigationControl, GeolocateControl } from "react-map-gl"
import "mapbox-gl/dist/mapbox-gl.css"
import { MEXICO_CENTER, type MapViewState, type ObraMarker } from "@/types"

interface ConstructionMapProps {
  obras?: ObraMarker[]
  onMarkerClick?: (obraId: string) => void
  onMapClick?: (lat: number, lng: number) => void
  interactive?: boolean
}

export function ConstructionMap({
  obras = [],
  onMarkerClick,
  onMapClick,
  interactive = true,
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
    <Map
      {...viewState}
      onMove={(evt) => setViewState(evt.viewState)}
      onClick={handleClick}
      style={{ width: "100%", height: "100%" }}
      mapStyle="mapbox://styles/mapbox/streets-v12"
      mapboxAccessToken={process.env.NEXT_PUBLIC_MAPBOX_TOKEN}
      interactive={interactive}
    >
      <NavigationControl position="bottom-right" />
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
            className="h-4 w-4 rounded-full border-2 border-white bg-blue-600 shadow-md cursor-pointer hover:scale-125 transition-transform"
            title={obra.titulo}
          />
        </Marker>
      ))}
    </Map>
  )
}
