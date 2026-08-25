import { apiClient } from './apiClient'

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
).replace(/\/$/, '')

function toNumberPrice(value) {
  if (value == null || value === '') return null
  const n = Number(value)
  return Number.isFinite(n) ? n : null
}

/** Convierte /media/... del backend en URL absoluta usable desde Vite. */
export function resolveMediaUrl(url) {
  if (!url) return null
  if (/^https?:\/\//i.test(url) || url.startsWith('data:')) return url
  if (url.startsWith('file:')) return null
  if (url.startsWith('/')) return `${API_BASE_URL}${url}`
  return `${API_BASE_URL}/${url}`
}

function isLocalFastImage(url) {
  if (!url || url.startsWith('file:')) return false
  if (/onedrive|1drv\.ms|sharepoint|download\.aspx/i.test(url)) return false
  return url.startsWith('/media/') || url.includes('/media/imagenes-productos/')
}

/** Proxy del backend (OneDrive u origen remoto). */
export function productImageProxyUrl(productId) {
  if (!productId) return null
  return `${API_BASE_URL}/api/catalogo/productos/${productId}/imagen/`
}

/**
 * Adapta el producto del backend al shape que usa ProductCard / ProductSection.
 */
export function mapProductFromApi(product) {
  const rawUrl =
    product?.imagen_principal?.url_imagen || product?.imagenes?.[0]?.url_imagen || ''

  let image = null
  if (isLocalFastImage(rawUrl)) {
    image = resolveMediaUrl(rawUrl)
  } else if (rawUrl) {
    image = productImageProxyUrl(product.id)
  }

  return {
    id: product.id,
    name: product.nombre,
    subtitle: product.marca_nombre || product.descripcion_corta || '',
    price: toNumberPrice(product.precio_actual) ?? 'Consultar',
    image,
    imageAlt: product.nombre,
    tag: product.categoria_nombre || undefined,
  }
}

/**
 * Lista productos paginados desde /api/catalogo/productos/
 */
export async function fetchProducts({
  page = 1,
  pageSize = 12,
  search = '',
  ordering = 'nombre',
  categoriaNombre = '',
  marcaNombre = '',
  tipoProducto = '',
  keywords = '',
  conImagen = null,
  nombreMinLen = null,
  signal,
} = {}) {
  const params = new URLSearchParams({
    page: String(page),
    page_size: String(pageSize),
    activo: 'true',
  })
  if (search && search.trim().length >= 2) params.set('q', search.trim())
  if (keywords && keywords.trim()) params.set('keywords', keywords.trim())
  if (ordering) params.set('ordering', ordering)
  if (categoriaNombre) params.set('categoria_nombre', categoriaNombre)
  if (marcaNombre) params.set('marca_nombre', marcaNombre)
  if (tipoProducto) params.set('tipo_producto', tipoProducto)
  if (conImagen === true) params.set('con_imagen', 'true')
  if (conImagen === false) params.set('con_imagen', 'false')
  if (nombreMinLen != null) params.set('nombre_min_len', String(nombreMinLen))

  const data = await apiClient.get(`/api/catalogo/productos/?${params}`, { signal })
  const results = Array.isArray(data?.results) ? data.results : []

  return {
    count: data?.count ?? results.length,
    next: data?.next ?? null,
    previous: data?.previous ?? null,
    products: results.map(mapProductFromApi),
  }
}

function resolveProductImage(product, rawUrl) {
  if (isLocalFastImage(rawUrl)) return resolveMediaUrl(rawUrl)
  if (rawUrl) return productImageProxyUrl(product.id)
  return null
}

const TIPO_PRODUCTO_LABEL = {
  MEDICAMENTO: 'Medicamento',
  OTC: 'OTC',
  DISPOSITIVO: 'Dispositivo',
  COSMETICO: 'Cosmético',
  OTRO: 'Otro',
}

const CONCENTRACION_RE =
  /(\d+(?:[.,]\d+)?\s*(?:mg|mcg|µg|ug|g|ml|ui|iu|%))/i
const FORMA_RE =
  /\b(tabletas?|c[aá]psulas?|comprimidos?|jarabe|crema|gel|gotas?|sobres?|ampollas?|suspensi[oó]n|ung[uü]ento|soluci[oó]n|polvo|spray|[oó]vulos?|jalea|loci[oó]n|emulsi[oó]n|inyectable|granulado)\b/i

function titleCase(value) {
  if (!value) return ''
  return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
}

function parseFichaFromNombre(nombre = '') {
  const conc = nombre.match(CONCENTRACION_RE)
  const forma = nombre.match(FORMA_RE)
  const pack = nombre.match(
    /(\d+)\s*(tabletas?|c[aá]psulas?|comprimidos?|sobres?|ampollas?|gotas?)\b/i,
  )
  return {
    concentracion: conc ? conc[1].replace(/\s+/g, ' ').toUpperCase() : '',
    forma: forma ? titleCase(forma[1]) : '',
    pack: pack ? `${pack[1]} ${titleCase(pack[2])}` : '',
  }
}

function presentacionComercial(product, parsedPack) {
  const nombre = (product.presentacion_nombre || '').trim()
  if (nombre && !/unidad|impres/i.test(nombre)) return nombre
  return parsedPack || ''
}

export function mapProductDetailFromApi(product) {
  const listed = mapProductFromApi(product)
  const gallery = Array.isArray(product?.imagenes)
    ? product.imagenes
        .map((img) => resolveProductImage(product, img?.url_imagen))
        .filter(Boolean)
    : []
  const image = listed.image || gallery[0] || null
  const parsed = parseFichaFromNombre(product.nombre || '')
  const name = (product.nombre || '').trim()
  const short = (product.descripcion_corta || '').trim()
  const long = (product.descripcion_larga || '').trim()
  const description =
    short && short.toLowerCase() !== name.toLowerCase() ? short : ''
  const descriptionLong =
    long && long.toLowerCase() !== name.toLowerCase() ? long : ''
  const referencia =
    product.referencia_fabricante &&
    product.referencia_fabricante !== product.marca_nombre
      ? product.referencia_fabricante
      : ''

  const specs = [
    { label: 'Registro Invima', value: product.registro_sanitario_numero },
    { label: 'Marca', value: product.marca_nombre },
    { label: 'Concentración', value: parsed.concentracion },
    { label: 'Forma farmacéutica', value: parsed.forma },
    { label: 'Presentación comercial', value: presentacionComercial(product, parsed.pack) },
    { label: 'SKU', value: product.sku },
    {
      label: 'Tipo',
      value: TIPO_PRODUCTO_LABEL[product.tipo_producto] || product.tipo_producto,
    },
    { label: 'Referencia', value: referencia },
  ].filter((row) => row.value)

  return {
    ...listed,
    sku: product.sku,
    description,
    descriptionLong,
    categoryId: product.categoria,
    images: gallery.length ? gallery : image ? [image] : [],
    specs,
    inventariable: product.inventariable,
    requiereFormula: product.requiere_formula,
  }
}

let categoriesPromise = null

export async function fetchCategories() {
  if (categoriesPromise) return categoriesPromise
  categoriesPromise = (async () => {
    try {
      const data = await apiClient.get(
        '/api/catalogo/categorias/?activo=true&con_productos=true&page_size=80&ordering=nombre',
      )
      const results = Array.isArray(data?.results) ? data.results : []
      return results.filter((item) => {
        const name = (item?.nombre || '').trim()
        if (!name || name === 'General') return false
        if (/^\d+$/.test(name)) return false
        return true
      })
    } catch (err) {
      categoriesPromise = null
      throw err
    }
  })()
  return categoriesPromise
}

export async function fetchProductById(productId, { signal } = {}) {
  if (!productId) throw new Error('Producto no válido')
  const data = await apiClient.get(`/api/catalogo/productos/${productId}/`, {
    signal,
  })
  return mapProductDetailFromApi(data)
}

export async function fetchHomeProductSections() {
  // Solo productos CON imagen en ambas secciones de vitrina.
  const [recommended, discounts] = await Promise.all([
    fetchProducts({
      page: 1,
      pageSize: 6,
      conImagen: true,
      nombreMinLen: 10,
      ordering: 'nombre',
    }),
    fetchProducts({
      page: 2,
      pageSize: 6,
      conImagen: true,
      nombreMinLen: 10,
      ordering: 'nombre',
    }),
  ])

  return {
    recommended: recommended.products,
    discounts: discounts.products,
  }
}
