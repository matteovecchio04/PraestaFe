import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ItemCard from '../components/items/ItemCard';
import { mockItems, categories } from '../data/mockData';

const benefits = [
  { icon: '💰', title: 'Risparmia', desc: 'Paga solo per i giorni che ti servono. Zero sprechi, massimo valore.' },
  { icon: '🌱', title: 'Sostenibile', desc: 'Meno produzione, meno rifiuti. Ogni prestito è un gesto per il pianeta.' },
  { icon: '🤝', title: 'Comunità', desc: 'Connettiti con persone del tuo quartiere. Costruisci fiducia e amicizie.' },
  { icon: '🔒', title: 'Sicuro', desc: 'Profili verificati, depositi cauzionali e valutazioni reciproche.' },
];

const steps = [
  { n: '1', label: 'Pubblica', desc: 'Scatta una foto e descrivi il tuo oggetto in 2 minuti.' },
  { n: '2', label: 'Ricevi richieste', desc: 'Gli utenti ti contattano e accordate i dettagli in chat.' },
  { n: '3', label: 'Guadagna', desc: 'Consegna l\'oggetto e ricevi il pagamento al termine del prestito.' },
];

export default function Landing() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const featured = mockItems.filter(i => i.available).slice(0, 4);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/marketplace?q=${encodeURIComponent(query)}`);
  };

  return (
    <Layout>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-emerald-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
          <div className="inline-flex items-center gap-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <span>🆕</span> Benvenuto nella sharing economy italiana
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
            Presta e prendi in prestito{' '}
            <span className="text-primary-500">qualsiasi cosa</span>
          </h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-10">
            Praesta connette chi ha oggetti inutilizzati con chi ne ha bisogno per pochi giorni. Risparmia denaro, riduci gli sprechi, costruisci la tua community.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <div className="relative flex-1">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Cosa stai cercando? Es. drone, trapano…"
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
              />
            </div>
            <button
              type="submit"
              className="bg-primary-500 hover:bg-primary-600 text-white font-semibold px-6 py-3.5 rounded-2xl shadow-sm transition-colors text-sm"
            >
              Cerca
            </button>
          </form>

          <p className="mt-4 text-xs text-gray-400 dark:text-gray-500">
            Oltre <strong className="text-gray-600 dark:text-gray-300">2.000 oggetti</strong> disponibili in tutta Italia
          </p>
        </div>

        {/* Decorative blobs */}
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary-200/40 dark:bg-primary-900/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-emerald-200/30 dark:bg-emerald-900/10 rounded-full blur-3xl pointer-events-none" />
      </section>

      {/* ── Categories ───────────────────────────────────────────────── */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Esplora per categoria</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm">Trova esattamente quello che ti serve.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={`/marketplace?category=${cat.id}`}
                className="flex flex-col items-center gap-2 p-3 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-primary-200 dark:hover:border-primary-800 hover:bg-primary-50/50 dark:hover:bg-primary-900/10 transition-all group"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                <span className="text-xs font-medium text-gray-600 dark:text-gray-400 text-center leading-tight">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Items ────────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">In evidenza</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">I migliori oggetti selezionati per te</p>
            </div>
            <Link
              to="/marketplace"
              className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 transition-colors flex items-center gap-1"
            >
              Vedi tutti
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featured.map(item => <ItemCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────────── */}
      <section className="py-16 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Come funziona</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-12">Metti a frutto gli oggetti che non usi. In 3 semplici passi.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {steps.map(s => (
              <div key={s.n} className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary-500 text-white font-bold text-lg flex items-center justify-center shadow-lg">
                  {s.n}
                </div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">{s.label}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-3.5 rounded-2xl shadow-sm transition-colors"
            >
              Inizia a prestare
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Benefits ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-2">Perché Praesta?</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-12">I vantaggi di far parte di una sharing community.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map(b => (
              <div
                key={b.title}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-4">{b.icon}</div>
                <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-2">{b.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────── */}
      <section className="py-20 bg-primary-500 dark:bg-primary-600">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Pronto a unirti alla comunità?</h2>
          <p className="text-primary-100 mb-8">Migliaia di oggetti ti aspettano. Crea il tuo account gratuito oggi.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/register" className="bg-white text-primary-600 hover:bg-primary-50 font-semibold px-8 py-3.5 rounded-2xl transition-colors">
              Crea un account
            </Link>
            <Link to="/marketplace" className="border border-primary-300 text-white hover:bg-primary-400 font-semibold px-8 py-3.5 rounded-2xl transition-colors">
              Sfoglia gli oggetti
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
