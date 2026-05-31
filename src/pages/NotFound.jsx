import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

const NotFound = () => (
  <main className="min-h-screen flex items-center justify-center px-6">
    <div className="text-center space-y-6">
      <p className="text-8xl font-extrabold gradient-text" aria-hidden="true">404</p>
      <h1 className="text-2xl font-bold text-text-primary">Page introuvable</h1>
      <p className="text-text-secondary">Cette page n'existe pas ou a été déplacée.</p>
      <Link to="/">
        <Button variant="primary">Retour à l'accueil</Button>
      </Link>
    </div>
  </main>
)

export default NotFound
