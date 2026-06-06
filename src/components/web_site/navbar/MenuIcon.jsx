const icons = {
  stethoscope: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M6 2v3a4 4 0 004 4 4 4 0 004-4V2M6 2H4a2 2 0 00-2 2v1a6 6 0 006 6M18 2h-2v3a4 4 0 01-4 4" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  physical: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M12 4v16M8 8l4-4 4 4M8 16l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  lungs: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M8 4c-2 2-3 5-3 8s1 6 3 8M16 4c2 2 3 5 3 8s-1 6-3 8M12 8v8" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  brain: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M8 6c0-2 1.5-3 4-3s4 1 4 3c2 0 3 1.5 3 3.5S18 13 16 13c0 2-1.5 3.5-4 3.5S8 15 8 13c-2 0-3-1.5-3-3.5S6 6 8 6z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  speech: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M4 6h12v6H9l-3 3V6z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  pediatrics: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <>
        <circle cx="12" cy="7" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
        <path d="M6 20c0-3 2.5-5 6-5s6 2 6 5" stroke="currentColor" strokeWidth="1.5" fill="none" />
      </>
    ),
  },
  medicine: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M12 4v16M4 12h16" stroke="currentColor" strokeWidth="2" />
    ),
  },
  dermo: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M8 6h8v12H8z M10 10h4" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  hygiene: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <circle cx="12" cy="14" r="5" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  glasses: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M3 12h4a2 2 0 002 2h6a2 2 0 002-2h4" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  baby: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <circle cx="12" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  orthopedics: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M6 18l6-12 6 12" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  nutrition: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M6 18l4-8 4 8M8 14h8" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  thermometer: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M12 4v12a3 3 0 106 0V4" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  food: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  beauty: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M10 6l2 12 2-12" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  home: {
    viewBox: '0 0 24 24',
    className: 'mega-menu-icon',
    children: (
      <path d="M4 10l8-6 8 6v8H4z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  chevronRight: {
    viewBox: '0 0 10 10',
    className: 'mega-menu-chevron',
    children: (
      <path d="M3 1L7 5L3 9" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
  chevronDown: {
    viewBox: '0 0 10 10',
    className: 'mega-menu-chevron mega-menu-chevron--down',
    children: (
      <path d="M1 3L5 7L9 3" stroke="currentColor" strokeWidth="1.5" fill="none" />
    ),
  },
}

export default function MenuIcon({ name, className }) {
  const icon = icons[name]
  if (!icon) return null

  return (
    <svg
      className={className ?? icon.className}
      viewBox={icon.viewBox}
      aria-hidden="true"
      focusable="false"
    >
      {icon.children}
    </svg>
  )
}
