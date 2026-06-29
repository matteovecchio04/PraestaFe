import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { PageSpinner } from '../components/common/Spinner';
import StarRating from '../components/common/StarRating';
import Avatar from '../components/common/Avatar';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import CategoryBadge from '../components/items/CategoryBadge';
import { mockItems } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { formatCurrency, daysBetween, formatDate } from '../utils/helpers';

export default function ItemDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const item = mockItems.find(i => i.id === id);

  const [activeImg, setActiveImg] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [requestForm, setRequestForm] = useState({ start: '', end: '', message: '' });
  const [requestSent, setRequestSent] = useState(false);

  if (!item) return (
    <Layout>
      <div className="flex flex-col items-center justify-center py-24 text-center px-4">
        <span className="text-5xl mb-4">😕</span>
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">Oggetto non trovato</h2>
        <Link to="/marketplace" className="text-primary-600 dark:text-primary-400 text-sm mt-2 hover:underline">Torna al marketplace</Link>
      </div>
    </Layout>
  );

  const isOwner = user?.id === item.ownerId;
  const nights = requestForm.start && requestForm.end ? daysBetween(requestForm.start, requestForm.end) : 0;
  const total = nights * item.pricePerDay;

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    // In production: await requestsApi.create({ itemId: item.id, ...requestForm })
    setRequestSent(true);
    setTimeout(() => { setModalOpen(false); setRequestSent(false); }, 2500);
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500 mb-6">
          <Link to="/" className="hover:text-gray-600 dark:hover:text-gray-300">Home</Link>
          <span>/</span>
          <Link to="/marketplace" className="hover:text-gray-600 dark:hover:text-gray-300">Marketplace</Link>
          <span>/</span>
          <span className="text-gray-600 dark:text-gray-300 truncate max-w-[180px]">{item.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ── Images ── */}
          <div className="flex flex-col gap-3">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-800">
              <img
                src={item.images[activeImg]}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            {item.images.length > 1 && (
              <div className="flex gap-2">
                {item.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${activeImg === i ? 'border-primary-500' : 'border-transparent opacity-60 hover:opacity-100'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Info ── */}
          <div className="flex flex-col gap-5">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CategoryBadge categoryId={item.category} />
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${item.available ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                  {item.available ? '✓ Disponibile' : '✗ Non disponibile'}
                </span>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">{item.title}</h1>
              <div className="flex items-center gap-2 mt-2">
                <StarRating rating={item.rating} size="md" />
                <span className="text-sm text-gray-500 dark:text-gray-400">({item.reviewCount} recensioni)</span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-4 border border-gray-100 dark:border-gray-800">
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-3xl font-bold text-gray-900 dark:text-white">€{item.pricePerDay}</span>
                <span className="text-gray-400 dark:text-gray-500">/giorno</span>
              </div>
              <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
                <span>Deposito: <strong className="text-gray-700 dark:text-gray-300">{formatCurrency(item.deposit)}</strong></span>
                <span>Min: <strong className="text-gray-700 dark:text-gray-300">{item.minDays}g</strong></span>
                <span>Max: <strong className="text-gray-700 dark:text-gray-300">{item.maxDays}g</strong></span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Descrizione</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.description}</p>
            </div>

            {/* Details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {item.location}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Condizione: {item.condition}
              </div>
            </div>

            {/* Tags */}
            {item.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {item.tags.map(t => (
                  <span key={t} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2.5 py-1 rounded-full">
                    #{t}
                  </span>
                ))}
              </div>
            )}

            {/* CTA */}
            {isOwner ? (
              <Button variant="secondary" fullWidth>Modifica annuncio</Button>
            ) : (
              <Button
                fullWidth
                size="lg"
                disabled={!item.available}
                onClick={() => setModalOpen(true)}
              >
                {item.available ? 'Richiedi prestito' : 'Non disponibile'}
              </Button>
            )}
            {!user && item.available && (
              <p className="text-xs text-center text-gray-400 dark:text-gray-500">
                <Link to="/login" className="text-primary-600 dark:text-primary-400 hover:underline">Accedi</Link> per richiedere il prestito.
              </p>
            )}
          </div>
        </div>

        {/* ── Owner Card ── */}
        <div className="mt-10 p-6 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Proprietario</h2>
          <div className="flex items-center gap-4">
            <Link to={`/profile/${item.owner.id}`}>
              <Avatar src={item.owner.avatar} name={item.owner.name} size="lg" />
            </Link>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <Link to={`/profile/${item.owner.id}`} className="font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  {item.owner.name}
                </Link>
                {item.owner.verified && (
                  <span className="text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 px-2 py-0.5 rounded-full">✓ Verificato</span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 mt-1">
                <StarRating rating={item.owner.rating} size="sm" />
                <span className="text-xs text-gray-400">{item.owner.reviewCount} recensioni</span>
                <span className="text-xs text-gray-400">📍 {item.owner.location}</span>
              </div>
              <div className="flex gap-4 mt-2 text-xs text-gray-500 dark:text-gray-400">
                <span>Risposta: <strong>{item.owner.responseRate}%</strong></span>
                <span>Tempo: <strong>{item.owner.responseTime}</strong></span>
              </div>
            </div>
            <Button variant="secondary" size="sm" onClick={() => navigate('/chat')}>
              Contatta
            </Button>
          </div>
          {item.owner.bio && (
            <p className="mt-4 text-sm text-gray-500 dark:text-gray-400 italic">"{item.owner.bio}"</p>
          )}
        </div>
      </div>

      {/* ── Borrow Request Modal ── */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Richiedi prestito">
        {requestSent ? (
          <div className="flex flex-col items-center gap-4 py-6">
            <span className="text-5xl">🎉</span>
            <p className="text-base font-semibold text-gray-800 dark:text-gray-200">Richiesta inviata!</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              {item.owner.name} riceverà una notifica e ti risponderà al più presto.
            </p>
          </div>
        ) : (
          <form onSubmit={handleRequestSubmit} className="flex flex-col gap-4">
            <div className="flex gap-3">
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Dal</label>
                <input
                  type="date"
                  value={requestForm.start}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={e => setRequestForm(f => ({ ...f, start: e.target.value }))}
                  required
                  className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Al</label>
                <input
                  type="date"
                  value={requestForm.end}
                  min={requestForm.start || new Date().toISOString().split('T')[0]}
                  onChange={e => setRequestForm(f => ({ ...f, end: e.target.value }))}
                  required
                  className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            {nights > 0 && (
              <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-3 text-sm">
                <div className="flex justify-between text-gray-700 dark:text-gray-300">
                  <span>€{item.pricePerDay} × {nights} giorn{nights !== 1 ? 'i' : 'o'}</span>
                  <span className="font-semibold">{formatCurrency(total)}</span>
                </div>
                <div className="flex justify-between text-gray-500 dark:text-gray-400 mt-1">
                  <span>Deposito cauzionale</span>
                  <span>{formatCurrency(item.deposit)}</span>
                </div>
                <div className="flex justify-between font-bold text-gray-900 dark:text-white mt-2 pt-2 border-t border-primary-100 dark:border-primary-800">
                  <span>Totale da versare</span>
                  <span>{formatCurrency(total + item.deposit)}</span>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Messaggio (opzionale)</label>
              <textarea
                rows={3}
                placeholder={`Ciao ${item.owner.name.split(' ')[0]}! Sono interessato a…`}
                value={requestForm.message}
                onChange={e => setRequestForm(f => ({ ...f, message: e.target.value }))}
                className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
              />
            </div>

            <Button type="submit" fullWidth size="lg" disabled={nights < item.minDays}>
              {nights < item.minDays && nights > 0
                ? `Minimo ${item.minDays} giorn${item.minDays !== 1 ? 'i' : 'o'}`
                : 'Invia richiesta'}
            </Button>
            <p className="text-xs text-center text-gray-400 dark:text-gray-500">
              Non verrà addebitato nulla finché il proprietario non accetta.
            </p>
          </form>
        )}
      </Modal>
    </Layout>
  );
}
