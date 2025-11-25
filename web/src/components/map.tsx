'use client'

import { Icon } from 'leaflet'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import type { Shelter } from '@/types'
import 'leaflet/dist/leaflet.css'

// Fix for default marker icon
const shelterIcon = new Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

const userIcon = new Icon({
  iconUrl:
    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

interface MapProps {
  shelters: Shelter[]
  userLocation?: { lat: number; lng: number } | null
  center?: [number, number]
  zoom?: number
}

function ChangeView({
  center,
  zoom,
}: {
  center: [number, number]
  zoom: number
}) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, zoom)
  }, [center, zoom, map])
  return null
}

export function LeafletMap({
  shelters,
  userLocation,
  center = [-30.0346, -51.2177],
  zoom = 12,
}: MapProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-full h-full bg-muted animate-pulse rounded-lg flex items-center justify-center">
        <span className="text-muted-foreground">Carregando mapa...</span>
      </div>
    )
  }

  const mapCenter: [number, number] = userLocation
    ? [userLocation.lat, userLocation.lng]
    : center

  return (
    <MapContainer
      center={mapCenter}
      zoom={zoom}
      className="w-full h-full rounded-lg z-0"
      scrollWheelZoom={true}
    >
      <ChangeView center={mapCenter} zoom={zoom} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {userLocation && (
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
          <Popup>
            <strong>Sua localização</strong>
          </Popup>
        </Marker>
      )}

      {shelters.map((shelter) => (
        <Marker
          key={shelter.id}
          position={[Number(shelter.latitude), Number(shelter.longitude)]}
          icon={shelterIcon}
        >
          <Popup>
            <div className="min-w-[200px]">
              <h3 className="font-bold text-sm mb-1">{shelter.name}</h3>
              <p className="text-xs text-gray-600 mb-2">{shelter.address}</p>
              {shelter.distance_km !== undefined && (
                <p className="text-xs text-blue-600 mb-2">
                  Distância: {shelter.distance_km} km
                </p>
              )}
              <Link
                href={`/abrigo/${shelter.id}`}
                className="text-xs text-blue-500 hover:underline"
              >
                Ver detalhes →
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}
