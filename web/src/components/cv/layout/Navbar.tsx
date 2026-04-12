import type { AnchorClickHandler } from '../model/types'
import { NAV_ITEMS } from '../model/cv.data'

type NavbarProps = {
  onAnchorClick: AnchorClickHandler
}

function Navbar({ onAnchorClick }: NavbarProps) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
      <div className="container">
        <div className="navbar-brand"></div>
        <button
          type="button"
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#myNavbar"
          aria-controls="myNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <i className="bi bi-list"></i>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="myNavbar">
          <ul className="nav nav-pills navbar-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.id} className="nav-item">
                <a
                  className="nav-link"
                  href={`#${item.id}`}
                  onClick={(e) => onAnchorClick(e, `#${item.id}`)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
