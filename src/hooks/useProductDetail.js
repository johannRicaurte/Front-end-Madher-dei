import { useEffect, useState } from 'react'
import { fetchProductById } from '../services/products'

/**
 * Carga un producto por id (detalle).
 */
export default function useProductDetail(productId) {
  const [state, setState] = useState({
    product: null,
    loading: Boolean(productId),
    error: null,
  })

  useEffect(() => {
    if (!productId) {
      setState({ product: null, loading: false, error: 'Producto no válido' })
      return undefined
    }

    let cancelled = false
    const controller = new AbortController()

    async function load() {
      setState((prev) => ({ ...prev, loading: true, error: null }))
      try {
        const product = await fetchProductById(productId, {
          signal: controller.signal,
        })
        if (cancelled) return
        setState({ product, loading: false, error: null })
      } catch (err) {
        if (cancelled || err?.name === 'AbortError') return
        setState({
          product: null,
          loading: false,
          error:
            err?.status === 404
              ? 'No se encontró el producto'
              : err?.message || 'No se encontró el producto',
        })
      }
    }

    load()
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [productId])

  return state
}
