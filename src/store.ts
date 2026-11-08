import { useEffect, useState } from 'react'

// Keeps a small piece of state across page reloads. Storage can be unavailable, so failures are ignored.
export function usePersisted<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? (JSON.parse(saved) as T) : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Private browsing can block storage. The state still works for this visit.
    }
  }, [key, value])

  return [value, setValue] as const
}

export type Filters = {
  query: string
  use: string
  brand: string
  gen: string
  sort: string
  saved: boolean
}

export const emptyFilters: Filters = { query: '', use: 'all', brand: 'all', gen: 'all', sort: 'low', saved: false }
