import { AlertTriangle, Pill, Search } from 'lucide-react'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface BaseMedicine {
  id: string
  name: string
  description?: string | null
  requiresPrescription?: boolean
}

interface MedicineItemProps {
  medicine: BaseMedicine
  /** Variante de exibição */
  variant?: 'simple' | 'stock'
  /** Quantidade disponível (exibe badge à direita) */
  quantity?: number
  /** Data de validade (apenas variant="stock") */
  expiryDate?: string | null
  /** Número do lote (apenas variant="stock") */
  lotNumber?: string | null
  /** Exibe botão de busca (apenas variant="simple") */
  showSearchButton?: boolean
  /** Classes adicionais para o container */
  className?: string
}

export function MedicineItem({
  medicine,
  variant = 'simple',
  quantity,
  expiryDate,
  lotNumber,
  showSearchButton = false,
  className,
}: MedicineItemProps) {
  const isStock = variant === 'stock'
  const showDescription =
    medicine.description && (isStock || variant === 'simple')

  return (
    <div
      className={cn(
        'flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors',
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <Pill
          className={cn(
            'text-muted-foreground shrink-0',
            isStock ? 'h-5 w-5' : 'h-4 w-4',
          )}
        />
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium">{medicine.name}</span>
            {medicine.requiresPrescription && (
              <Badge variant="destructive" className="text-xs">
                <AlertTriangle className="h-3 w-3 mr-1" />
                Receita
              </Badge>
            )}
          </div>
          {showDescription && (
            <p className="text-sm text-muted-foreground">
              {medicine.description}
            </p>
          )}
          {isStock && expiryDate && (
            <p className="text-xs text-muted-foreground">
              Validade: {new Date(expiryDate).toLocaleDateString('pt-BR')}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {/* Quantidade */}
        {quantity !== undefined && (
          <div className={isStock ? 'text-right' : ''}>
            <Badge
              variant={isStock && quantity > 10 ? 'default' : 'secondary'}
              className="text-sm"
            >
              {quantity} un.
            </Badge>
            {isStock && lotNumber && (
              <p className="text-xs text-muted-foreground mt-1">
                Lote: {lotNumber}
              </p>
            )}
          </div>
        )}

        {/* Botão de busca */}
        {showSearchButton && (
          <Button variant="ghost" size="sm" asChild>
            <Link href={`/buscar?name=${encodeURIComponent(medicine.name)}`}>
              <Search className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
    </div>
  )
}
