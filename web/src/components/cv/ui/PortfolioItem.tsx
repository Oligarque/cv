import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { PortfolioSubItem } from '../model/types'

type PortfolioItemProps = {
  href?: string
  imageSrc: string
  alt: string
  label?: ReactNode
  mode?: 'spa' | 'legacy'
  subItems?: PortfolioSubItem[]
}

function PortfolioItem({
  href,
  imageSrc,
  alt,
  label,
  mode = 'legacy',
  subItems,
}: PortfolioItemProps) {
  const legacyBaseUrl = import.meta.env.VITE_LEGACY_BASE_URL as string | undefined

  const resolveUrl = (url: string) =>
    mode === 'legacy' && legacyBaseUrl ? new URL(url, legacyBaseUrl).toString() : url

  const cardContent = (
    <>
      <img src={imageSrc} className="img-thumbnail" alt={alt} />
      {label}
    </>
  )

  // Single item (regular portfolio link)
  if (!subItems || subItems.length === 0) {
    if (!href) return null

    return (
      <div className="col-md-4">
        {mode === 'spa' ? (
          <Link to={href}>{cardContent}</Link>
        ) : (
          <a href={resolveUrl(href)} target="_blank" rel="noopener noreferrer">
            {cardContent}
          </a>
        )}
      </div>
    )
  }

  // Split item (for subItems like burger + admin)
  return (
    <div className="col-md-4">
      <div className="portfolio-split-container">
        <div className="portfolio-split-image">
          <img src={imageSrc} className="img-thumbnail" alt={alt} />
        </div>

        <div className="portfolio-split-items">
          {subItems.map((subItem, index) => (
            <a
              key={subItem.label}
              href={resolveUrl(subItem.href)}
              target="_blank"
              rel="noopener noreferrer"
              className={`portfolio-split-link ${index === 0 ? 'top' : 'bottom'}`}
              title={subItem.label}
            >
              {subItem.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PortfolioItem
