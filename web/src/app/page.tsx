'use client'

import { useQuery } from '@tanstack/react-query'
import {
  AlertCircle,
  ChevronRight,
  Loader2,
  MapPin,
  RefreshCw,
} from 'lucide-react'
import Link from 'next/link'
import { LeafletMapClient } from '@/components/leaflet-map-client'
import { ShelterCard } from '@/components/shelter-card'
import { Button } from '@/components/ui/button'
import { useLocation } from '@/hooks/use-location'
import { api } from '@/lib/api'

export default function HomePage() {
  const {
    location,
    loading: locationLoading,
    error: locationError,
    retry: retryLocation,
    permissionDenied,
  } = useLocation()

  const { data: shelters = [], isLoading } = useQuery({
    queryKey: ['shelters', location?.lat, location?.lng],
    queryFn: () =>
      api.getShelters({
        lat: location?.lat,
        lng: location?.lng,
        // No radius limit - shows all shelters ordered by distance
      }),
    enabled: !!location,
  })

  // Show only 3 closest shelters in the list
  const closestShelters = shelters.slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <section className="text-center py-8">
        <h1 className="text-3xl font-bold mb-2">MedAbrigo</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Encontre medicamentos disponíveis em abrigos emergenciais próximos a
          você. Sistema de apoio para situações de desastres naturais.
        </p>
        <div className="mt-4 flex justify-center gap-4 flex-wrap">
          <Button asChild size="lg">
            <Link href="/buscar">Buscar Medicamentos</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/abrigos">Ver Todos os Abrigos</Link>
          </Button>
        </div>
      </section>

      {/* Location Status */}
      {locationLoading && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Obtendo sua localização...</span>
        </div>
      )}

      {locationError && (
        <div className="flex items-center justify-between gap-2 text-amber-600 bg-amber-50 p-3 rounded-lg">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm">
              {permissionDenied
                ? 'Permissão negada. Ative a localização nas configurações do navegador.'
                : 'Não foi possível obter sua localização. Usando Porto Alegre como referência.'}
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

      {location && (
        <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>
            Sua localização: {location.lat.toFixed(4)},{' '}
            {location.lng.toFixed(4)}
          </span>
        </div>
      )}

      {/* Map Section */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Abrigos Próximos</h2>
        <div className="h-[400px] rounded-lg overflow-hidden border">
          <LeafletMapClient
            shelters={shelters}
            userLocation={location}
            className="w-full h-[400px] bg-muted animate-pulse rounded-lg flex items-center justify-center"
          />
        </div>
      </section>

      {/* Closest Shelters List (only 3) */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">
            Abrigos Mais Próximos
            {closestShelters.length > 0 && (
              <span className="text-sm font-normal text-muted-foreground ml-2">
                (Top 3)
              </span>
            )}
          </h2>
          {shelters.length > 3 && (
            <Button asChild variant="ghost" size="sm" className="gap-1">
              <Link href="/abrigos">
                Ver todos ({shelters.length})
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : closestShelters.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>Nenhum abrigo encontrado na sua região.</p>
            <Button asChild variant="link" className="mt-2">
              <Link href="/abrigos">Ver todos os abrigos</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {closestShelters.map((shelter) => (
              <ShelterCard key={shelter.id} shelter={shelter} showDistance />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
