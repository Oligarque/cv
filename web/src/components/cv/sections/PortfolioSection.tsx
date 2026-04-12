import PortfolioItem from '../ui/PortfolioItem'
import { PORTFOLIO_ITEMS } from '../model/cv.data'

function PortfolioSection() {
  return (
    <section id="portfolio">
      <div className="container">
        <div className="white-divider"></div>
        <div className="heading">
          <h2>Portfolio</h2>
        </div>
        <div className="row">
          {PORTFOLIO_ITEMS.map((item, index) => (
            <PortfolioItem
              key={item.href ?? `${item.alt}-split-${index}`}
              href={item.href}
              imageSrc={item.imageSrc}
              alt={item.alt}
              label={item.label}
              mode={item.mode}
              subItems={item.subItems}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PortfolioSection
