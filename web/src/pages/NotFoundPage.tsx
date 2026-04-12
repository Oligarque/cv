import { Link } from 'react-router-dom'
import './not-found.css'

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <p className="status">404</p>
        <h1>Page introuvable</h1>
        <p>
          La page que vous cherchez n&apos;existe pas ou a ete deplacee.
        </p>
        <div className="actions">
          <Link to="/" className="btn-primary">Retour au CV</Link>
          <a href="/burger/" className="btn-secondary">Acceder au module PHP Burger</a>
        </div>
      </div>
    </main>
  )
}

export default NotFoundPage
