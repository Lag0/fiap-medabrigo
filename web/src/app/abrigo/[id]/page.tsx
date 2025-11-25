'use client'

import { useQuery } from '@tanstack/react-query'
import {
  ArrowLeft,
  Calendar,
  Loader2,
  MapPin,
  Navigation,
  Package,
  Phone,
  Pill,
  Users,
} from 'lucide-react'
import Link from 'next/link'
import { use } from 'react'
import { LeafletMapClient } from '@/components/leaflet-map-client'
import { MedicineItem } from '@/components/medicine-item'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { api } from '@/lib/api'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function ShelterDetailPage({ params }: PageProps) {
  const { id } = use(params)

  const { data: shelter, isLoading: shelterLoading } = useQuery({
    queryKey: ['shelter', id],
    queryFn: () => api.getShelter(id),
  })

  const { data: stock = [], isLoading: stockLoading } = useQuery({
    queryKey: ['shelter-stock', id],
    queryFn: () => api.getShelterStock(id),
  })

  const isLoading = shelterLoading || stockLoading

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!shelter) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-bold mb-2">Abrigo não encontrado</h1>
        <p className="text-muted-foreground mb-4">
          O abrigo solicitado não existe ou foi removido.
        </p>
        <Button asChild>
          <Link href="/">Voltar para início</Link>
        </Button>
      </div>
    )
  }

  const groupedStock = stock.reduce(
    (acc, item) => {
      const categoryName = item.category?.name || 'Sem categoria'
      if (!acc[categoryName]) {
        acc[categoryName] = []
      }
      acc[categoryName].push(item)
      return acc
    },
    {} as Record<string, typeof stock>,
  )

  const totalMedicines = stock.length
  const totalQuantity = stock.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" asChild className="gap-2">
        <Link href="/">
          <ArrowLeft className="h-4 w-4" />
          Voltar
        </Link>
      </Button>

      {/* Header */}
      <div className="px-6 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h1 className="text-2xl font-bold">{shelter.name}</h1>
            <Badge variant={shelter.isActive ? 'default' : 'secondary'}>
              {shelter.isActive ? 'Ativo' : 'Inativo'}
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{shelter.address}</span>
          </div>
        </div>
        <div className="flex gap-2">
          {shelter.phone && (
            <Button asChild variant="outline">
              <a href={`tel:${shelter.phone}`}>
                <Phone className="h-4 w-4 mr-2" />
                {shelter.phone}
              </a>
            </Button>
          )}
          <Button asChild>
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${shelter.latitude},${shelter.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Navigation className="h-4 w-4 mr-2" />
              Navegar
            </a>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Capacidade</p>
                <p className="text-base font-bold">
                  {shelter.capacity || 'N/A'} pessoas
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="flex items-center gap-2">
              <Pill className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Medicamentos</p>
                <p className="text-base font-bold">{totalMedicines} tipos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="flex items-center gap-2">
              <Package className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">
                  Total em estoque
                </p>
                <p className="text-base font-bold">{totalQuantity} un.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-xs text-muted-foreground">Categorias</p>
                <p className="text-base font-bold">
                  {Object.keys(groupedStock).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Map */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Localização</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] rounded-lg overflow-hidden">
            <LeafletMapClient
              shelters={[shelter]}
              center={[Number(shelter.latitude), Number(shelter.longitude)]}
              zoom={15}
              className="w-full h-[300px] bg-muted animate-pulse rounded-lg flex items-center justify-center"
            />
          </div>
        </CardContent>
      </Card>

      {/* Stock */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Medicamentos Disponíveis</CardTitle>
        </CardHeader>
        <CardContent>
          {stock.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Pill className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhum medicamento cadastrado neste abrigo.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedStock).map(([category, items]) => (
                <div key={category}>
                  <h3 className="font-semibold text-sm text-muted-foreground mb-3">
                    {category}
                  </h3>
                  <div className="grid gap-2">
                    {items.map((item) => (
                      <MedicineItem
                        key={item.id}
                        medicine={item.medicine}
                        variant="stock"
                        quantity={item.quantity}
                        expiryDate={item.expiryDate}
                        lotNumber={item.lotNumber}
                      />
                    ))}
                  </div>
                  <Separator className="mt-4" />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
