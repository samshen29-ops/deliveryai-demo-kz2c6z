import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Locale, Localized } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function localize(value: Localized, locale: Locale) {
  return value[locale]
}

export const currency = {
  en: { symbol: '$', code: 'USD', rate: 1 },
  zh: { symbol: '¥', code: 'CNY', rate: 1 },
} as const

export function formatPrice(usd: number, cny: number, locale: Locale) {
  if (locale === 'zh') return `¥${cny.toLocaleString('zh-CN')}`
  return `$${usd.toLocaleString('en-US')}`
}

export function formatFreeShipping(locale: Locale) {
  return locale === 'zh' ? '满 ¥1,500 免运费' : 'Complimentary shipping over $200'
}

export function freeShippingThreshold(locale: Locale) {
  return locale === 'zh' ? 1500 : 200
}

export function subtotalForLocale(usd: number, cny: number, locale: Locale) {
  return locale === 'zh' ? cny : usd
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function safeWrite(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be unavailable in private browsing; the in-memory state remains usable.
  }
}

export function createOrderId() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6)
  const random = Math.random().toString(36).toUpperCase().slice(2, 5)
  return `ME-${stamp}${random}`
}
