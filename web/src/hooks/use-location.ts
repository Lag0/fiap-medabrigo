'use client'

import { useCallback, useEffect, useState } from 'react'

interface Location {
  lat: number
  lng: number
}

interface UseLocationReturn {
  location: Location | null
  error: string | null
  loading: boolean
  retry: () => void
  permissionDenied: boolean
}

// Default location: Porto Alegre, RS
const DEFAULT_LOCATION: Location = {
  lat: -30.0346,
  lng: -51.2177,
}

export function useLocation(): UseLocationReturn {
  const [location, setLocation] = useState<Location | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [permissionDenied, setPermissionDenied] = useState(false)

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocalização não suportada pelo navegador')
      setLocation(DEFAULT_LOCATION)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
        setPermissionDenied(false)
        setError(null)
        setLoading(false)
      },
      (err) => {
        // GeolocationPositionError codes:
        // 1 = PERMISSION_DENIED
        // 2 = POSITION_UNAVAILABLE
        // 3 = TIMEOUT
        if (err.code === 1) {
          setPermissionDenied(true)
          setError('Permissão de localização negada')
        } else if (err.code === 3) {
          setError('Tempo esgotado ao obter localização')
        } else {
          setError('Não foi possível obter sua localização')
        }
        setLocation(DEFAULT_LOCATION)
        setLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes cache
      },
    )
  }, [])

  useEffect(() => {
    requestLocation()
  }, [requestLocation])

  return { location, error, loading, retry: requestLocation, permissionDenied }
}
