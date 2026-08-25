import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MenuIcon from './MenuIcon'
import {
  buildProductFiltersFromMenuPath,
  filtersToSearchParams,
} from '../../../services/catalogFilters'

function getColumns(items, path) {
  const columns = [items]
  let currentItems = items

  for (const index of path) {
    const currentItem = currentItems[index]
    const children = currentItem?.children

    if (!Array.isArray(children) || children.length === 0) {
      break
    }

    columns.push(children)
    currentItems = children
  }

  return columns
}

function MegaMenuItem({ item, isActive, onHover, onSelect, showIcon }) {
  const hasChildren = Array.isArray(item.children) && item.children.length > 0

  return (
    <button
      type="button"
      className={`mega-menu-item${isActive ? ' mega-menu-item--active' : ''}`}
      onMouseEnter={onHover}
      onFocus={onHover}
      onClick={() => onSelect?.(item)}
      aria-expanded={hasChildren ? isActive : undefined}
    >
      <span className="mega-menu-item-label">
        {showIcon && item.icon ? <MenuIcon name={item.icon} /> : null}
        <span>{item.label}</span>
      </span>

      {hasChildren ? <MenuIcon name="chevronRight" /> : null}
    </button>
  )
}

function MobileMenuItem({ item, showIcon, depth = 0, pathLabels = [], onSelect }) {
  const [isOpen, setIsOpen] = useState(false)
  const hasChildren = Array.isArray(item.children) && item.children.length > 0
  const nextPath = [...pathLabels, item.label]

  const handleClick = () => {
    if (hasChildren) {
      setIsOpen((prev) => !prev)
      return
    }
    onSelect?.(item, nextPath)
  }

  return (
    <div className="mobile-menu-item" style={{ '--depth': depth }}>
      <button
        type="button"
        className={`mobile-menu-item-btn${isOpen ? ' mobile-menu-item-btn--open' : ''}`}
        onClick={handleClick}
        aria-expanded={hasChildren ? isOpen : undefined}
      >
        <span className="mega-menu-item-label">
          {showIcon && item.icon ? <MenuIcon name={item.icon} /> : null}
          <span>{item.label}</span>
        </span>
        {hasChildren ? <MenuIcon name="chevronDown" /> : null}
      </button>

      {hasChildren && isOpen ? (
        <div className="mobile-menu-sublist">
          {item.children.map((child, index) => (
            <MobileMenuItem
              key={child.id ?? `${depth}-${child.label}-${index}`}
              item={child}
              showIcon={false}
              depth={depth + 1}
              pathLabels={nextPath}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

function DesktopMegaMenu({ label, items, showIcons, onSelectCategory }) {
  const [isOpen, setIsOpen] = useState(false)
  const [activePath, setActivePath] = useState([])

  const columns = useMemo(() => getColumns(items, activePath), [items, activePath])

  const handleItemHover = useCallback((level, index) => {
    setActivePath((prevPath) => {
      const nextPath = prevPath.slice(0, level)
      nextPath[level] = index
      return nextPath
    })
  }, [])

  const handleSelect = useCallback(
    (item, level = 0) => {
      const labels = []
      let current = items
      for (let i = 0; i < level; i += 1) {
        const idx = activePath[i]
        if (idx == null || !current?.[idx]) break
        labels.push(current[idx].label)
        current = current[idx].children || []
      }
      labels.push(item.label)
      onSelectCategory?.(item, labels)
      const hasChildren = Array.isArray(item.children) && item.children.length > 0
      if (!hasChildren) {
        setIsOpen(false)
        setActivePath([])
      }
    },
    [onSelectCategory, items, activePath],
  )

  return (
    <div
      className={`navbar-dropdown${isOpen ? ' navbar-dropdown--open' : ''}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => {
        setIsOpen(false)
        setActivePath([])
      }}
    >
      <button
        type="button"
        className="navbar-bottom-link navbar-dropdown-trigger"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => {
          if (label === 'Productos') {
            onSelectCategory?.({ label: 'Productos' }, ['Productos'])
          }
        }}
      >
        <span>{label}</span>
        <MenuIcon name="chevronDown" className="navbar-chevron-down" />
      </button>

      <div className="mega-menu" role="menu" aria-hidden={!isOpen}>
        {columns.map((columnItems, level) => (
          <div key={`column-${level}`} className="mega-menu-column">
            <div className="mega-menu-list">
              {columnItems.map((item, index) => (
                <MegaMenuItem
                  key={item.id ?? `${level}-${item.label}-${index}`}
                  item={item}
                  isActive={activePath[level] === index}
                  showIcon={showIcons && level === 0}
                  onHover={() => handleItemHover(level, index)}
                  onSelect={(selected) => handleSelect(selected, level)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MobileMegaMenu({ label, items, showIcons, onSelectCategory }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={`mobile-menu-section${isOpen ? ' mobile-menu-section--open' : ''}`}>
      <button
        type="button"
        className="mobile-menu-trigger"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span>{label}</span>
        <MenuIcon name="chevronDown" />
      </button>

      {isOpen ? (
        <div className="mobile-menu-list">
          {items.map((item, index) => (
            <MobileMenuItem
              key={item.id ?? `mobile-${item.label}-${index}`}
              item={item}
              showIcon={showIcons}
              onSelect={(selected, pathLabels) => {
                onSelectCategory?.(selected, pathLabels)
                setIsOpen(false)
              }}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}

export default function MegaMenu({ label, items = [], showIcons = false, variant = 'desktop' }) {
  const navigate = useNavigate()

  const handleSelectCategory = useCallback(
    (item, pathLabels = []) => {
      if (label !== 'Productos' || !item?.label) return
      if (item.label === 'Productos' && pathLabels.length <= 1) {
        navigate('/productos')
        return
      }
      const labels = pathLabels.length ? pathLabels : [item.label]
      const mapped = buildProductFiltersFromMenuPath(labels)
      const params = filtersToSearchParams({
        ...mapped,
        label: mapped.label || item.label,
      })
      navigate(`/productos?${params.toString()}`)
    },
    [navigate, label],
  )

  if (variant === 'mobile') {
    return (
      <MobileMegaMenu
        label={label}
        items={items}
        showIcons={showIcons}
        onSelectCategory={handleSelectCategory}
      />
    )
  }

  return (
    <DesktopMegaMenu
      label={label}
      items={items}
      showIcons={showIcons}
      onSelectCategory={handleSelectCategory}
    />
  )
}
