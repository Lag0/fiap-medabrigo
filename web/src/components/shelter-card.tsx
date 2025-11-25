import { MapPin, Navigation, Phone, Users } from 'lucide-react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Shelter } from '@/types'

interface ShelterCardProps {
  shelter: Shelter
  showDistance?: boolean
}

export function ShelterCard({
  shelter,
  showDistance = false,
}: ShelterCardProps) {
  const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${shelter.latitude},${shelter.longitude}`

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg">{shelter.name}</CardTitle>
          {showDistance && shelter.distance_km !== undefined && (
            <Badge variant="secondary" className="shrink-0">
              {shelter.distance_km} km
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
          <span>{shelter.address}</span>
        </div>

        {shelter.phone && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 shrink-0" />
            <a href={`tel:${shelter.phone}`} className="hover:text-foreground">
              {shelter.phone}
            </a>
          </div>
        )}

        {shelter.capacity && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Users className="h-4 w-4 shrink-0" />
            <span>Capacidade: {shelter.capacity} pessoas</span>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button asChild variant="outline" size="sm" className="flex-1">
            <Link href={`/abrigo/${shelter.id}`}>Ver detalhes</Link>
          </Button>
          <Button asChild variant="default" size="sm">
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
