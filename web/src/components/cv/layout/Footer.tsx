import type { AnchorClickHandler } from '../model/types'
import { FOOTER_TEXT } from '../model/cv.data'

type FooterProps = {
  onAnchorClick: AnchorClickHandler
}

function Footer({ onAnchorClick }: FooterProps) {
  return (
    <footer className="text-center">
      <a href="#about" onClick={(e) => onAnchorClick(e, '#about')}><span className="bi bi-chevron-up"></span></a>
      <h5>{FOOTER_TEXT}</h5>
    </footer>
  )
}

export default Footer
