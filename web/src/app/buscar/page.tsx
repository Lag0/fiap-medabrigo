'use client'

import { useQuery } from '@tanstack/react-query'
import {
  AlertCircle,
  Loader2,
  MapPin,
  Navigation,
  Pill,
  RefreshCw,
  Search,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { MedicineItem } from '@/components/medicine-item'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { useLocation } from '@/hooks/use-location'
import { api } from '@/lib/api'
import type { SearchResult } from '@/types'

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [submittedTerm, setSubmittedTerm] = useState('')
  const {
    location,
    loading: locationLoading,
    error: locationError,
    retry: retryLocation,
    permissionDenied,
  } = useLocation()

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['search', submittedTerm, location?.lat, location?.lng],
    queryFn: () =>
      api.searchMedicines({
        name: submittedTerm || undefined,
        lat: location?.lat,
        lng: location?.lng,
      }),
    enabled: !!location && submittedTerm !== '',
  })

  const results = data?.results || []

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmittedTerm(searchTerm)
  }

  // Group results by shelter for better UX
  const groupedResults = results.reduce(
    (acc, result) => {
      const shelterId = result.shelter.id
      if (!acc[shelterId]) {
        acc[shelterId] = {
          shelter: result.shelter,
          medicines: [],
        }
      }
      acc[shelterId].medicines.push(result.medicine)
      return acc
    },
    {} as Record<
      string,
      {
        shelter: SearchResult['shelter']
        medicines: SearchResult['medicine'][]
      }
    >,
  )

  const sortedGroups = Object.values(groupedResults).sort(
    (a, b) => a.shelter.distance_km - b.shelter.distance_km,
  )

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-2">Buscar Medicamentos</h1>
        <p className="text-muted-foreground">
          Digite o nome do medicamento para encontrar abrigos que possuem em
          estoque
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="flex gap-2 max-w-xl mx-auto">
        <Input
          type="text"
          placeholder="Ex: Dipirona, Paracetamol..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" disabled={locationLoading || !searchTerm}>
          {isFetching ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Search className="h-4 w-4" />
          )}
          <span className="ml-2 hidden sm:inline">Buscar</span>
        </Button>
      </form>

      {/* Location Status */}
      {locationLoading && (
        <div className="flex items-center justify-center gap-2 text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Obtendo sua localização...</span>
        </div>
      )}

      {locationError && (
        <div className="flex items-center justify-between gap-2 text-amber-600 bg-amber-50 p-3 rounded-lg max-w-xl mx-auto">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm">
              {permissionDenied
                ? 'Permissão negada. Ative a localização nas configurações.'
                : 'Usando Porto Alegre como referência.'}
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

      {/* Results */}
      {submittedTerm && !isLoading && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              Resultados para &quot;{submittedTerm}&quot;
            </h2>
            <Badge variant="secondary">
              {results.length} medicamento(s) em {sortedGroups.length} abrigo(s)
            </Badge>
          </div>

          {sortedGroups.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                <Pill className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Nenhum medicamento encontrado com esse nome.</p>
                <p className="text-sm mt-2">
                  Tente buscar por outro nome ou verifique a ortografia.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {sortedGroups.map(({ shelter, medicines }) => (
                <Card key={shelter.id}>
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg">{shelter.name}</CardTitle>
                      <Badge variant="outline">{shelter.distance_km} km</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{shelter.address}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Separator />
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">
                        Medicamentos disponíveis:
                      </h4>
                      <div className="grid gap-2">
                        {medicines.map((medicine) => (
                          <MedicineItem
                            key={medicine.id}
                            medicine={medicine}
                            quantity={medicine.quantity_available}
                            className="p-2"
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="flex-1"
                      >
                        <Link href={`/abrigo/${shelter.id}`}>Ver abrigo</Link>
                      </Button>
                      <Button asChild size="sm">
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${shelter.latitude},${shelter.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Navigation className="h-4 w-4 mr-1" />
                          Navegar
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Initial State */}
      {!submittedTerm && (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Digite o nome de um medicamento para começar a busca.</p>
            <p className="text-sm mt-2">
              Mostraremos os abrigos mais próximos que possuem o medicamento.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
