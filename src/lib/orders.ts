import { safeRead, safeWrite } from '@/lib/utils'
import type { CartLine } from '@/types'

export interface OrderRecord {
  id: string
  createdAt: string
  email: string
  name: string
  address: string
  city: string
  postal: string
  country: string
  delivery: 'standard' | 'express'
  lines: CartLine[]
  subtotalUsd: number
  subtotalCny: number
  shippingUsd: number
  shippingCny: number
  totalUsd: number
  totalCny: number
}

const ORDER_KEY = 'maison-elan-last-order'

export function saveOrder(order: OrderRecord) {
  safeWrite(ORDER_KEY, order)
}

export function readOrder(orderId?: string): OrderRecord | null {
  const order = safeRead<OrderRecord | null>(ORDER_KEY, null)
  if (!order || !order.id) return null
  if (orderId && order.id !== orderId) return null
  return order
}
