import { http } from './http'

export interface InventoryItem {
  id: number
  barcode: string
  stock: number
  createdAt?: string
  updatedAt?: string
}

export interface InventoryPage {
  list: InventoryItem[]
  total: number
  pageNum: number
  pageSize: number
  totalPages: number
  hasNext: boolean
}

export interface InventoryStock {
  barcode: string
  stock: number
}

export function getInventory(params: { barcode?: string; page?: number; size?: number }) {
  return http.get<InventoryPage>('/inventory', params)
}

export function getInventoryByBarcode(barcode: string) {
  return http.get<InventoryStock>(`/inventory/barcode/${encodeURIComponent(barcode)}`)
}

export function importInventory(file: File) {
  const form = new FormData()
  form.append('file', file)
  return http.post<boolean>('/inventory/import', form)
}
