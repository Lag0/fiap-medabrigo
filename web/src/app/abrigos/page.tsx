'use client'

import { useQuery } from '@tanstack/react-query'
import { AlertCircle, ArrowLeft, Loader2, MapPin, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import { LeafletMapClient } from '@/components/leaflet-map-client'
import { ShelterCard } from '@/components/shelter-card'
import { Button } from '@/components/ui/button'
import { useLocation } from '@/hooks/use-location'
import { api } from '@/lib/api'

export default function AllSheltersPage() {
  const {
    location,
    error: locationError,
    retry: retryLocation,
    permissionDenied,
  } = useLocation()

  // Fetch all shelters without location filter
  const { data: allShelters = [], isLoading: allLoading } = useQuery({
    queryKey: ['all-shelters'],
    queryFn: () => api.getShelters(),
  })

  // Fetch shelters with distance if location available
  const { data: sheltersWithDistance = [] } = useQuery({
    queryKey: ['shelters-distance', location?.lat, location?.lng],
    queryFn: () =>
      api.getShelters({
        lat: location?.lat,
        lng: location?.lng,
      }),
    enabled: !!location,
  })

  // Use shelters with distance if available, otherwise all shelters
  const shelters = location ? sheltersWithDistance : allShelters
  const isLoading = allLoading

  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="flex flex-col items-start gap-4">
        <Button variant="ghost" asChild className="gap-2">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </Button>

        <div>
          <h1 className="text-2xl font-bold">Todos os Abrigos</h1>
          <p className="text-muted-foreground">
            Visualize todos os abrigos cadastrados no sistema
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          <span>{shelters.length} abrigos cadastrados</span>
        </div>
        {location && !locationError && (
          <span className="text-xs">
            (ordenados por distância da sua localização)
          </span>
        )}
      </div>

      {/* Location Error */}
      {locationError && (
        <div className="flex items-center justify-between gap-2 text-amber-600 bg-amber-50 p-3 rounded-lg">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm">
              {permissionDenied
                ? 'Permissão negada. Ative a localização para ver distâncias.'
                : 'Não foi possível obter sua localização.'}
            </span>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={retryLocation}
            className="flex-shrink-0"
          >
            <RefreshCw className="h-3 w-3 mr-1" />
            Tentar
          </Button>
        </div>
      )}

      {/* Map with all shelters */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Mapa de Abrigos</h2>
        <div className="h-[500px] rounded-lg overflow-hidden border">
          <LeafletMapClient
            shelters={shelters}
            userLocation={location}
            zoom={location ? 10 : 5}
            center={
              location ? [location.lat, location.lng] : [-23.55, -46.63] // Centro do Brasil / SP
            }
          />
        </div>
      </section>

      {/* Full Shelters List */}
      <section>
        <h2 className="text-xl font-semibold mb-4">
          Lista Completa de Abrigos
        </h2>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : shelters.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            Nenhum abrigo cadastrado.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {shelters.map((shelter) => (
              <ShelterCard
                key={shelter.id}
                shelter={shelter}
                showDistance={!!location}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
