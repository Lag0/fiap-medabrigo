import type {
  Category,
  Medicine,
  SearchResponse,
  Shelter,
  StockItem,
} from '@/types'

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3333/api/v1'

async function fetcher<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      'ngrok-skip-browser-warning': 'true',
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`)
  }

  return response.json()
}

export const api = {
  // Shelters
  getShelters: (params?: { lat?: number; lng?: number; radius?: number }) => {
    const searchParams = new URLSearchParams()
    if (params?.lat) searchParams.set('lat', params.lat.toString())
    if (params?.lng) searchParams.set('lng', params.lng.toString())
    if (params?.radius) searchParams.set('radius', params.radius.toString())
    const query = searchParams.toString()
    return fetcher<Shelter[]>(`/shelters${query ? `?${query}` : ''}`)
  },

  getShelter: (id: string) => fetcher<Shelter>(`/shelters/${id}`),

  getShelterStock: (id: string) =>
    fetcher<StockItem[]>(`/shelters/${id}/stock`),

  // Categories
  getCategories: () => fetcher<Category[]>('/categories'),

  // Medicines
  getMedicines: (params?: { categoryId?: string; name?: string }) => {
    const searchParams = new URLSearchParams()
    if (params?.categoryId) searchParams.set('categoryId', params.categoryId)
    if (params?.name) searchParams.set('name', params.name)
    const query = searchParams.toString()
    return fetcher<Medicine[]>(`/medicines${query ? `?${query}` : ''}`)
  },

  // Search
  searchMedicines: (params: {
    name?: string
    lat?: number
    lng?: number
    radius?: number
  }) => {
    const searchParams = new URLSearchParams()
    if (params.name) searchParams.set('name', params.name)
    if (params.lat !== undefined) searchParams.set('lat', params.lat.toString())
    if (params.lng !== undefined) searchParams.set('lng', params.lng.toString())
    if (params.radius) searchParams.set('radius', params.radius.toString())
    return fetcher<SearchResponse>(
      `/search/medicines?${searchParams.toString()}`,
    )
  },
}
