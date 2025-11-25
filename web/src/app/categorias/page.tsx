'use client'

import { useQuery } from '@tanstack/react-query'
import {
  ChevronDown,
  ChevronRight,
  Loader2,
  Pill,
  Search,
  Tag,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { MedicineItem } from '@/components/medicine-item'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { api } from '@/lib/api'
import { cn } from '@/lib/utils'
import type { Medicine } from '@/types'

export default function CategoriesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(),
  )

  const { data: categories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.getCategories(),
  })

  const { data: medicines = [], isLoading: medicinesLoading } = useQuery({
    queryKey: ['medicines'],
    queryFn: () => api.getMedicines(),
  })

  const isLoading = categoriesLoading || medicinesLoading

  // Group medicines by category
  const medicinesByCategory = medicines.reduce(
    (acc, medicine) => {
      const categoryId = medicine.categoryId || 'uncategorized'
      if (!acc[categoryId]) {
        acc[categoryId] = []
      }
      acc[categoryId].push(medicine)
      return acc
    },
    {} as Record<string, Medicine[]>,
  )

  // Filter medicines by search term
  const filteredMedicines = searchTerm
    ? medicines.filter(
        (m) =>
          m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          m.description?.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    : null

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev)
      if (next.has(categoryId)) {
        next.delete(categoryId)
      } else {
        next.add(categoryId)
      }
      return next
    })
  }

  const expandAll = () => {
    setExpandedCategories(new Set(categories.map((c) => c.id)))
  }

  const collapseAll = () => {
    setExpandedCategories(new Set())
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-2">Categorias de Medicamentos</h1>
        <p className="text-muted-foreground">
          Navegue pelos medicamentos organizados por categoria
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Filtrar medicamentos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Stats */}
      <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Tag className="h-4 w-4" />
          <span>{categories.length} categorias</span>
        </div>
        <div className="flex items-center gap-2">
          <Pill className="h-4 w-4" />
          <span>{medicines.length} medicamentos</span>
        </div>
      </div>

      {/* Search Results */}
      {filteredMedicines && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Search className="h-5 w-5" />
              Resultados para "{searchTerm}"
              <Badge variant="secondary">{filteredMedicines.length}</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {filteredMedicines.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">
                Nenhum medicamento encontrado.
              </p>
            ) : (
              <div className="grid gap-2">
                {filteredMedicines.map((medicine) => (
                  <MedicineItem
                    key={medicine.id}
                    medicine={medicine}
                    showSearchButton
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Categories List */}
      {!filteredMedicines && (
        <>
          {/* Expand/Collapse buttons */}
          <div className="flex justify-center gap-2">
            <Button variant="outline" size="sm" onClick={expandAll}>
              Expandir todas
            </Button>
            <Button variant="outline" size="sm" onClick={collapseAll}>
              Recolher todas
            </Button>
          </div>

          <div className="space-y-4">
            {categories.map((category) => {
              const categoryMedicines = medicinesByCategory[category.id] || []
              const isExpanded = expandedCategories.has(category.id)

              return (
                <Card key={category.id}>
                  <CardHeader
                    className="cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={() => toggleCategory(category.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-lg transition-colors',
                            isExpanded
                              ? 'bg-primary text-primary-foreground'
                              : 'bg-muted',
                          )}
                        >
                          <Tag className="h-5 w-5" />
                        </div>
                        <div>
                          <CardTitle className="text-lg">
                            {category.name}
                          </CardTitle>
                          {category.description && (
                            <p className="text-sm text-muted-foreground">
                              {category.description}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary">
                          {categoryMedicines.length} medicamento
                          {categoryMedicines.length !== 1 ? 's' : ''}
                        </Badge>
                        {isExpanded ? (
                          <ChevronDown className="h-5 w-5 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-muted-foreground" />
                        )}
                      </div>
                    </div>
                  </CardHeader>

                  {isExpanded && (
                    <CardContent className="pt-0">
                      {categoryMedicines.length === 0 ? (
                        <p className="text-muted-foreground text-center py-4">
                          Nenhum medicamento nesta categoria.
                        </p>
                      ) : (
                        <div className="grid gap-2">
                          {categoryMedicines.map((medicine) => (
                            <MedicineItem
                              key={medicine.id}
                              medicine={medicine}
                              showSearchButton
                            />
                          ))}
                        </div>
                      )}
                    </CardContent>
                  )}
                </Card>
              )
            })}

            {/* Uncategorized medicines */}
            {medicinesByCategory.uncategorized?.length > 0 && (
              <Card>
                <CardHeader
                  className="cursor-pointer hover:bg-muted/50 transition-colors"
                  onClick={() => toggleCategory('uncategorized')}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                        <Pill className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">Sem categoria</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Medicamentos não categorizados
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary">
                        {medicinesByCategory.uncategorized.length} medicamento
                        {medicinesByCategory.uncategorized.length !== 1
                          ? 's'
                          : ''}
                      </Badge>
                      {expandedCategories.has('uncategorized') ? (
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </CardHeader>

                {expandedCategories.has('uncategorized') && (
                  <CardContent className="pt-0">
                    <div className="grid gap-2">
                      {medicinesByCategory.uncategorized.map((medicine) => (
                        <MedicineItem
                          key={medicine.id}
                          medicine={medicine}
                          showSearchButton
                        />
                      ))}
                    </div>
                  </CardContent>
                )}
              </Card>
            )}
          </div>
        </>
      )}

      {/* CTA */}
      <div className="text-center pt-4">
        <p className="text-sm text-muted-foreground mb-3">
          Procurando um medicamento específico?
        </p>
        <Button asChild>
          <Link href="/buscar">
            <Search className="h-4 w-4 mr-2" />
            Buscar em abrigos próximos
          </Link>
        </Button>
      </div>
    </div>
  )
}
