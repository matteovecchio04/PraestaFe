import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <span className="text-2xl">🔄</span>
              <span className="text-xl font-bold text-gray-900 dark:text-white">Praesta</span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              La piattaforma italiana per prestare e prendere in prestito oggetti tra persone di fiducia.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Esplora</h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link to="/marketplace" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Marketplace</Link></li>
              <li><Link to="/marketplace?category=electronics" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Elettronica</Link></li>
              <li><Link to="/marketplace?category=sports" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Sport</Link></li>
              <li><Link to="/marketplace?category=photography" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Fotografia</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Account</h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link to="/register" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Registrati</Link></li>
              <li><Link to="/login" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Accedi</Link></li>
              <li><Link to="/dashboard" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Azienda</h4>
            <ul className="flex flex-col gap-2 text-sm text-gray-500 dark:text-gray-400">
              <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Chi siamo</a></li>
              <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Come funziona</a></li>
              <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Termini di servizio</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()} Praesta. Tutti i diritti riservati.
          </p>
          <div className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
            <span>🌱</span>
            <span>Prestare è più green che comprare</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
