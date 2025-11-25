export interface Category {
  id: string
  name: string
  description: string | null
  createdAt: string
}

export interface Shelter {
  id: string
  name: string
  address: string
  latitude: string
  longitude: string
  capacity: number | null
  phone: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
  distance_km?: number
}

export interface Medicine {
  id: string
  name: string
  description: string | null
  categoryId: string | null
  requiresPrescription: boolean
  createdAt: string
  category?: {
    id: string
    name: string
  } | null
}

export interface StockItem {
  id: string
  shelterId: string
  medicineId: string
  quantity: number
  expiryDate: string | null
  lotNumber: string | null
  updatedAt: string
  medicine: {
    id: string
    name: string
    description: string | null
    requiresPrescription: boolean
  }
  category: {
    id: string | null
    name: string | null
  }
}

export interface SearchResult {
  shelter: {
    id: string
    name: string
    address: string
    phone: string | null
    latitude: string
    longitude: string
    distance_km: number
  }
  medicine: {
    id: string
    name: string
    description: string | null
    requiresPrescription: boolean
    category: string | null
    quantity_available: number
  }
}

export interface SearchResponse {
  results: SearchResult[]
}
