import { useEffect, useState } from 'react'
import { fetchHomeProductSections } from '../services/products'

const initialState = {
  recommended: [],
  discounts: [],
  loading: true,
  error: null,
}

/**
 * Carga las secciones de productos del home desde el backend.
 */
export default function useHomeProducts() {
  const [state, setState] = useState(initialState)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setState((prev) => ({ ...prev, loading: true, error: null }))
      try {
        const data = await fetchHomeProductSections()
        if (cancelled) return
        setState({
          recommended: data.recommended,
          discounts: data.discounts,
          loading: false,
          error: null,
        })
      } catch (err) {
        if (cancelled) return
        setState({
          recommended: [],
          discounts: [],
          loading: false,
          error: err?.message || 'No se pudieron cargar los productos',
        })
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return state
}
