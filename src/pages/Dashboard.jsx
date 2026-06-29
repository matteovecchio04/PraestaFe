import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Button from '../components/common/Button';
import Avatar from '../components/common/Avatar';
import Badge from '../components/common/Badge';
import StarRating from '../components/common/StarRating';
import { useAuth } from '../context/AuthContext';
import { mockItems, mockRequests } from '../data/mockData';
import { formatDate, getStatusColor, getStatusLabel, formatCurrency } from '../utils/helpers';
import CategoryBadge from '../components/items/CategoryBadge';

const tabs = ['I miei annunci', 'Le mie richieste', 'I miei prestiti'];

export default function Dashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState(0);

  const myListings = mockItems.filter(i => i.ownerId === user?.id);
  const myRequests = mockRequests.filter(r => r.borrowerId === user?.id);
  const myLoans = mockRequests.filter(r => r.item?.ownerId === user?.id);

  const stats = [
    { label: 'Annunci attivi', value: myListings.filter(i => i.available).length, icon: '📦' },
    { label: 'Richieste in attesa', value: myLoans.filter(r => r.status === 'pending').length, icon: '⏳' },
    { label: 'Prestiti completati', value: myLoans.filter(r => r.status === 'completed').length, icon: '✅' },
    { label: 'Valutazione media', value: user?.rating ? user.rating.toFixed(1) : '—', icon: '⭐' },
  ];

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Avatar src={user?.avatar} name={user?.name} size="lg" />
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Ciao, {user?.name?.split(' ')[0]}! 👋</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
            </div>
          </div>
          <Button size="sm" onClick={() => {}}>
            + Nuovo annuncio
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {stats.map(s => (
            <div key={s.label} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 text-center">
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</div>
              <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-100 dark:bg-gray-900 rounded-xl p-1 mb-6">
          {tabs.map((t, i) => (
            <button
              key={t}
              onClick={() => setActiveTab(i)}
              className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === i ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* ── Tab 0: My Listings ── */}
        {activeTab === 0 && (
          <div>
            {myListings.length === 0 ? (
              <EmptyState icon="📦" title="Nessun annuncio" desc="Pubblica il tuo primo oggetto e inizia a guadagnare." cta="Crea annuncio" ctaHref="/items/new" />
            ) : (
              <div className="flex flex-col gap-3">
                {myListings.map(item => (
                  <div key={item.id} className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 hover:shadow-sm transition-shadow">
                    <img src={item.images[0]} alt={item.title} className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <Link to={`/items/${item.id}`} className="text-sm font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 truncate block">
                        {item.title}
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        <CategoryBadge categoryId={item.category} />
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.available ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'}`}>
                          {item.available ? 'Disponibile' : 'Non disp.'}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1.5">
                        <StarRating rating={item.rating} size="sm" />
                        <span className="text-xs text-gray-400">({item.reviewCount} rec.)</span>
                        <span className="text-xs font-medium text-gray-700 dark:text-gray-300">€{item.pricePerDay}/g</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">Modifica</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Tab 1: My Requests ── */}
        {activeTab === 1 && (
          <div>
            {myRequests.length === 0 ? (
              <EmptyState icon="🔍" title="Nessuna richiesta" desc="Sfoglia il marketplace e richiedi il tuo primo prestito." cta="Esplora" ctaHref="/marketplace" />
            ) : (
              <div className="flex flex-col gap-3">
                {myRequests.map(req => (
                  <RequestCard key={req.id} request={req} type="borrower" />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Tab 2: My Loans ── */}
        {activeTab === 2 && (
          <div>
            {myLoans.length === 0 ? (
              <EmptyState icon="🏠" title="Nessun prestito ricevuto" desc="Le richieste per i tuoi oggetti appariranno qui." cta="I miei annunci" ctaHref="#" ctaAction={() => setActiveTab(0)} />
            ) : (
              <div className="flex flex-col gap-3">
                {myLoans.map(req => (
                  <RequestCard key={req.id} request={req} type="owner" />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}

function RequestCard({ request, type }) {
  const other = type === 'borrower' ? request.item?.owner : request.borrower;
  return (
    <div className="flex items-start gap-4 p-4 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800">
      <img src={request.item?.images[0]} alt="" className="w-16 h-16 rounded-xl object-cover flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/items/${request.item?.id}`} className="text-sm font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 truncate">
            {request.item?.title}
          </Link>
          <span className={`flex-shrink-0 text-xs px-2.5 py-0.5 rounded-full font-medium ${getStatusColor(request.status)}`}>
            {getStatusLabel(request.status)}
          </span>
        </div>
        <div className="flex flex-wrap gap-3 mt-1.5 text-xs text-gray-500 dark:text-gray-400">
          <span>📅 {formatDate(request.startDate)} → {formatDate(request.endDate)}</span>
          <span className="font-medium text-gray-700 dark:text-gray-300">{formatCurrency(request.totalPrice)}</span>
        </div>
        {other && (
          <div className="flex items-center gap-2 mt-2">
            <Avatar src={other.avatar} name={other.name} size="xs" />
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {type === 'borrower' ? 'Proprietario' : 'Richiedente'}:{' '}
              <Link to={`/profile/${other.id}`} className="font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400">
                {other.name}
              </Link>
            </span>
          </div>
        )}
        {request.message && (
          <p className="mt-2 text-xs text-gray-400 dark:text-gray-500 italic truncate">"{request.message}"</p>
        )}
        {request.status === 'pending' && type === 'owner' && (
          <div className="flex gap-2 mt-3">
            <Button size="sm">Accetta</Button>
            <Button variant="secondary" size="sm">Rifiuta</Button>
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState({ icon, title, desc, cta, ctaHref, ctaAction }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <span className="text-4xl mb-3">{icon}</span>
      <h3 className="text-base font-semibold text-gray-700 dark:text-gray-300 mb-1">{title}</h3>
      <p className="text-sm text-gray-400 dark:text-gray-500 mb-5 max-w-xs">{desc}</p>
      {ctaAction ? (
        <Button size="sm" onClick={ctaAction}>{cta}</Button>
      ) : (
        <Link to={ctaHref}><Button size="sm">{cta}</Button></Link>
      )}
    </div>
  );
}
