export const serviciosMenu = [
  { label: 'Medicina general', icon: 'stethoscope' },
  { label: 'Terapia física', icon: 'physical' },
  { label: 'Terapia respiratoria', icon: 'lungs' },
  { label: 'Psicología', icon: 'brain' },
  { label: 'Terapia de lenguaje', icon: 'speech' },
  { label: 'Pediatría', icon: 'pediatrics' },
]

export const productosMenu = [
  {
    label: 'Medicamentos',
    icon: 'medicine',
    children: [
      {
        label: 'Venta libre',
        children: [
          {
            label: 'Salud Sexual',
            children: [
              { label: 'Preservativos' },
              { label: 'Lubricantes' },
              { label: 'Pruebas de embarazo' },
              { label: 'Cremas y óvulos' },
            ],
          },
          {
            label: 'Medicina alternativa',
            children: [
              { label: 'Naturales' },
              { label: 'Homeopáticos' },
            ],
          },
          { label: 'Droga blanca' },
        ],
      },
      {
        label: 'Bajo formula médica',
        children: [
          { label: 'Medicamentos recetados' },
          { label: 'Tratamientos especializados' },
          { label: 'Antibióticos' },
          { label: 'Medicamentos para enfermedades crónicas' },
        ],
      },
    ],
  },
  {
    label: 'Dermocosmética',
    icon: 'dermo',
    children: [
      {
        label: 'Cuidado facial',
        children: [
          { label: 'Hidratantes' },
          { label: 'Limpiadores' },
          { label: 'Anti-edad' },
          { label: 'Esfoliantes' },
          { label: 'Mascarillas' },
        ],
      },
      {
        label: 'Cuidado corporal',
        children: [
          { label: 'Hidratantes' },
          { label: 'Protección solar' },
          { label: 'Tratamientos' },
        ],
      },
      {
        label: 'Cuidado capilar',
        children: [
          { label: 'Shampoo' },
          { label: 'Acondicionadores' },
          { label: 'Tratamientos' },
        ],
      },
      { label: 'Dermatológicos' },
    ],
  },
  {
    label: 'Higiene y cuidado personal',
    icon: 'hygiene',
    children: [
      {
        label: 'Cuidado oral',
        children: [
          { label: 'Cremas dentales' },
          { label: 'Cepillos dentales' },
          { label: 'Enjuagues bucales' },
          { label: 'Cedas dentales' },
        ],
      },
      { label: 'Cuidado del cabello' },
      { label: 'Cuidado de la piel' },
      {
        label: 'Higiene íntima',
        children: [
          { label: 'Toallas higiénicas' },
          { label: 'Tampones' },
          { label: 'Jabones íntimos' },
        ],
      },
      {
        label: 'Incontinencia',
        children: [{ label: 'Pañales para adultos' }],
      },
    ],
  },
  {
    label: 'Salud visual',
    icon: 'glasses',
    children: [
      { label: 'Gafas y accesorios' },
      { label: 'Soluciones y gotas' },
    ],
  },
  {
    label: 'Mamás y bebés',
    icon: 'baby',
    children: [
      { label: 'Cuidado de la mamá' },
      {
        label: 'Cuidado del bebé',
        children: [
          { label: 'Pañales' },
          { label: 'Alimentación' },
          { label: 'Higiene del bebé' },
        ],
      },
    ],
  },
  {
    label: 'Ortopedia y movilidad',
    icon: 'orthopedics',
    children: [
      { label: 'Ortopedia' },
      { label: 'Fisioterapia' },
      { label: 'Equipos de cuidado en casa' },
    ],
  },
  {
    label: 'Nutrición y suplementos',
    icon: 'nutrition',
    children: [
      {
        label: 'Vitaminas',
        children: [
          { label: 'Multivitamínicos (Niños y adultos)' },
          { label: 'Vitamina C' },
        ],
      },
      {
        label: 'Suplementos',
        children: [
          { label: 'Nutrición deportiva' },
          { label: 'Suplementos naturales' },
        ],
      },
    ],
  },
  {
    label: 'Terapia respiratoria',
    icon: 'lungs',
    children: [
      { label: 'Nebulizadores' },
      { label: 'Accesorios' },
    ],
  },
  {
    label: 'Medición y diagnóstico',
    icon: 'thermometer',
    children: [
      { label: 'Termómetros' },
      { label: 'Tensiómetros' },
      { label: 'Accesorios médicos' },
    ],
  },
  {
    label: 'Alimentos y bebidas',
    icon: 'food',
    children: [
      { label: 'Snacks' },
      { label: 'Dulces y chocolates' },
      {
        label: 'Bebidas',
        children: [
          { label: 'Agua' },
          { label: 'Gaseosa' },
          { label: 'Jugos' },
          { label: 'Energizantes' },
        ],
      },
    ],
  },
  {
    label: 'Belleza',
    icon: 'beauty',
    children: [
      { label: 'Cosméticos' },
      { label: 'Maquillaje' },
      { label: 'Perfumes' },
    ],
  },
  {
    label: 'Hogar y mascotas',
    icon: 'home',
    children: [
      { label: 'Higiene del hogar' },
      { label: 'Cuidado de mascotas' },
      { label: 'Accesorios para el hogar' },
    ],
  },
]
