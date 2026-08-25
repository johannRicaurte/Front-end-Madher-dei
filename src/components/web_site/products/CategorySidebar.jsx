import { Link } from 'react-router-dom'
import MenuIcon from '../navbar/MenuIcon'
import {
  buildProductFiltersFromMenuPath,
  filtersToSearchParams,
} from '../../../services/catalogFilters'

function categoryHref(pathLabels) {
  const mapped = buildProductFiltersFromMenuPath(pathLabels)
  const params = filtersToSearchParams({
    ...mapped,
    label: pathLabels[pathLabels.length - 1] || mapped.label,
  })
  return params.toString() ? `/productos?${params.toString()}` : '/productos'
}

function hasActiveDescendant(item, activeLabel) {
  if (!activeLabel) return false
  if (item.label === activeLabel) return true
  return (item.children || []).some((child) =>
    hasActiveDescendant(child, activeLabel),
  )
}

function FlyoutLinks({ items, ancestors, activeLabel, depth = 0 }) {
  return items.map((child) => {
    const path = [...ancestors, child.label]
    const isActive = activeLabel === child.label
    return (
      <div key={path.join(' / ')} className="products-page__flyout-group">
        <Link
          to={categoryHref(path)}
          className={`products-page__flyout-link${isActive ? ' is-active' : ''}`}
          style={{ paddingLeft: `${14 + depth * 12}px` }}
        >
          {child.label}
        </Link>
        {child.children?.length ? (
          <FlyoutLinks
            items={child.children}
            ancestors={path}
            activeLabel={activeLabel}
            depth={depth + 1}
          />
        ) : null}
      </div>
    )
  })
}

export default function CategorySidebar({ items = [], activeLabel = '' }) {
  return (
    <aside className="products-page__sidebar" aria-label="Categorías">
      {items.map((item) => {
        const to = categoryHref([item.label])
        const isActive = hasActiveDescendant(item, activeLabel)
        return (
          <div key={item.label} className="products-page__cat-wrap">
            <Link
              to={to}
              className={`products-page__cat${isActive ? ' is-active' : ''}`}
            >
              <span className="mega-menu-item-label">
                {item.icon ? <MenuIcon name={item.icon} /> : null}
                <span>{item.label}</span>
              </span>
              {item.children?.length ? <MenuIcon name="chevronRight" /> : null}
            </Link>
            {item.children?.length ? (
              <div className="products-page__flyout">
                <FlyoutLinks
                  items={item.children}
                  ancestors={[item.label]}
                  activeLabel={activeLabel}
                />
              </div>
            ) : null}
          </div>
        )
      })}
    </aside>
  )
}
