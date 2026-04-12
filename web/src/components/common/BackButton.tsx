import { Link } from 'react-router-dom'
import './back-button.css'

interface BackButtonProps {
  label?: string
  className?: string
}

function BackButton({ label = 'Retour au CV', className = '' }: BackButtonProps) {
  const classes = `back-button ${className}`.trim()
  return (
    <Link to="/#portfolio" className={classes}>
      ← {label}
    </Link>
  )
}

export default BackButton
