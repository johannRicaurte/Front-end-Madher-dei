/**
 * Mapea labels del menú web → filtros del API (categorías SIIGO + palabras clave).
 * Las hojas heredan categoría del ancestro; las subcategorías usan keywords
 * para no devolver todo "Cuidado Personal".
 */
export const MENU_CATEGORY_MAP = {
  Medicamentos: { categoriaNombre: 'Medicamentos' },
  'Venta libre': { categoriaNombre: 'Medicamentos' },
  'Bajo formula médica': { categoriaNombre: 'Medicamentos' },
  'Medicamentos recetados': { categoriaNombre: 'Medicamentos' },
  Dermocosmética: { categoriaNombre: 'Dermocosmet' },
  'Higiene y cuidado personal': { categoriaNombre: 'Cuidado Personal' },
  'Cuidado oral': {
    categoriaNombre: 'Cuidado Personal',
    keywords:
      'cepillo,dental,enjuague,listerine,colgate,seda dental,crema dental,pasta dental,oral-b,oral b,fluocardent,proquident',
  },
  'Cuidado del cabello': {
    categoriaNombre: 'Cuidado Personal',
    keywords:
      'shampoo,champu,acondicionador,crema de peinar,savital,pantene,sedal,head,tinte,bigen,keratina,tratamiento capilar',
  },
  'Cuidado de la piel': {
    categoriaNombre: 'Cuidado Personal',
    keywords:
      'crema corporal,locion,talco,aceite corporal,bio oil,bloqueador,bronceador,autobronceador,humectante,vaselina,nivea sun,nude',
  },
  'Higiene íntima': {
    categoriaNombre: 'Cuidado Personal',
    keywords:
      'intim,kotex,tampon,nosotras,intibon,toalla higien,protectores diario,protector diario,always,stayfree,jabon intim,gel intim,toallitas intim',
  },
  'Toallas higiénicas': {
    categoriaNombre: 'Cuidado Personal',
    keywords: 'toalla,kotex,nosotras,always,stayfree,protectores diario,protector diario',
  },
  Tampones: {
    categoriaNombre: 'Cuidado Personal',
    keywords: 'tampon',
  },
  'Jabones íntimos': {
    categoriaNombre: 'Cuidado Personal',
    keywords: 'jabon intim,gel intim,intibon,intimo,intima',
  },
  Incontinencia: {
    categoriaNombre: 'Cuidado Personal',
    keywords: 'tena,plenitud,incontinenc,pants discreet,slip ultra',
  },
  'Pañales para adultos': {
    categoriaNombre: 'Cuidado Personal',
    keywords: 'tena,plenitud,incontinenc,pants discreet,slip ultra,panal adulto',
  },
  'Cuidado facial': { categoriaNombre: 'Dermocosmet' },
  'Cuidado corporal': {
    categoriaNombre: 'Cuidado Personal',
    keywords:
      'crema corporal,locion,talco,aceite corporal,gel de bano,jabon,humectante,vaselina',
  },
  'Cuidado capilar': {
    categoriaNombre: 'Cuidado Personal',
    keywords: 'shampoo,champu,acondicionador,crema de peinar,keratina,tratamiento capilar',
  },
  Dermatológicos: { categoriaNombre: 'Dermocosmet' },
  Hidratantes: {
    keywords: 'hidrat,humect,moist',
  },
  Limpiadores: { keywords: 'limpiador,gel limpiador,foam,espuma facial' },
  'Anti-edad': { keywords: 'anti edad,antiedad,anti-edad,retinol,anti wrinkle' },
  Exfoliantes: { keywords: 'exfol,scrub' },
  Mascarillas: { keywords: 'mascarilla,mask' },
  'Protección solar': {
    keywords: 'solar,fps,bloqueador,protector solar,photoderm,isdin fusion',
  },
  Shampoo: { keywords: 'shampoo,champu' },
  Acondicionadores: { keywords: 'acondicionador' },
  'Cremas dentales': { keywords: 'crema dental,pasta dental,colgate,fluocardent' },
  'Cepillos dentales': { keywords: 'cepillo dental,cepillo,oral-b,oral b' },
  'Enjuagues bucales': { keywords: 'enjuague,listerine,bucal' },
  'Cedas dentales': { keywords: 'seda dental,hilo dental' },
  'Salud visual': { search: 'oftal' },
  'Gafas y accesorios': { search: 'gafa' },
  'Soluciones y gotas': { search: 'oftal' },
  'Mamás y bebés': { categoriaNombre: 'Maternidad' },
  'Cuidado de la mamá': { categoriaNombre: 'Maternidad' },
  'Cuidado del bebé': { categoriaNombre: 'Maternidad' },
  'Higiene del bebé': {
    categoriaNombre: 'Maternidad',
    keywords: 'bebe,baby,huggies,pequenin,pequeñin,toalla humed,jabon baby',
  },
  Alimentación: {
    categoriaNombre: 'Maternidad',
    keywords: 'formula,nan,similac,compota,cereal infantil,leche infantil',
  },
  'Ortopedia y movilidad': { categoriaNombre: 'Ortoped' },
  Ortopedia: { categoriaNombre: 'Ortoped' },
  'Nutrición y suplementos': { categoriaNombre: 'Nutric' },
  Vitaminas: { categoriaNombre: 'Nutric' },
  Suplementos: { categoriaNombre: 'Nutric' },
  'Terapia respiratoria': { search: 'nebuliz' },
  Nebulizadores: { search: 'nebuliz' },
  'Medición y diagnóstico': { categoriaNombre: 'Equipos medic' },
  Termómetros: { search: 'termomet' },
  Tensiómetros: { search: 'tensiomet' },
  'Alimentos y bebidas': { categoriaNombre: 'Alimentos' },
  Belleza: { categoriaNombre: 'Cosmeticos' },
  Cosméticos: { categoriaNombre: 'Cosmeticos' },
  Maquillaje: { categoriaNombre: 'Cosmeticos', keywords: 'labial,rimel,base,rubor,delineador,maquill' },
  Perfumes: { search: 'perfume' },
  'Hogar y mascotas': { categoriaNombre: 'Limpieza' },
  'Higiene del hogar': { categoriaNombre: 'Limpieza' },
  'Cuidado de mascotas': { search: 'mascot' },
  'Salud Sexual': { categoriaNombre: 'Salud Sexual' },
  Preservativos: { categoriaNombre: 'Salud Sexual', search: 'preservativ' },
  Lubricantes: { categoriaNombre: 'Salud Sexual', search: 'lubricant' },
  'Pruebas de embarazo': { categoriaNombre: 'Salud Sexual', search: 'embarazo' },
  Naturales: { categoriaNombre: 'Productos Naturales' },
  Homeopáticos: { categoriaNombre: 'Productos Naturales' },
  'Droga blanca': { categoriaNombre: 'Drogas Blancas' },
  Pañales: { categoriaNombre: 'Maternidad', search: 'panal' },
}

export function buildProductFiltersFromMenuLabel(label) {
  return buildProductFiltersFromMenuPath(label ? [label] : [])
}

export function buildProductFiltersFromMenuPath(labels = []) {
  const path = labels.filter(Boolean)
  const title = path[path.length - 1] || ''
  const filters = { label: title }

  for (let i = path.length - 1; i >= 0; i -= 1) {
    const mapped = MENU_CATEGORY_MAP[path[i]]
    if (!mapped) continue
    if (!filters.categoriaNombre && mapped.categoriaNombre) {
      filters.categoriaNombre = mapped.categoriaNombre
    }
    if (!filters.search && mapped.search) {
      filters.search = mapped.search
    }
    if (!filters.keywords && mapped.keywords) {
      filters.keywords = mapped.keywords
    }
    if (!filters.tipoProducto && mapped.tipoProducto) {
      filters.tipoProducto = mapped.tipoProducto
    }
  }

  return filters
}

export function filtersToSearchParams(filters = {}) {
  const params = new URLSearchParams()
  if (filters.search) params.set('q', filters.search)
  if (filters.keywords) params.set('k', filters.keywords)
  if (filters.categoriaNombre) params.set('categoria', filters.categoriaNombre)
  if (filters.marcaNombre) params.set('marca', filters.marcaNombre)
  if (filters.tipoProducto) params.set('tipo', filters.tipoProducto)
  if (filters.label) params.set('titulo', filters.label)
  return params
}

export function searchParamsToFilters(searchParams) {
  const pageRaw = Number.parseInt(searchParams.get('page') || '1', 10)
  return {
    search: searchParams.get('q') || '',
    keywords: searchParams.get('k') || '',
    categoriaNombre: searchParams.get('categoria') || '',
    marcaNombre: searchParams.get('marca') || '',
    tipoProducto: searchParams.get('tipo') || '',
    label: searchParams.get('titulo') || '',
    page: Number.isFinite(pageRaw) && pageRaw > 0 ? pageRaw : 1,
  }
}