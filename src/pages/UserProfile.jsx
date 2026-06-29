import { useParams, Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import Avatar from '../components/common/Avatar';
import StarRating from '../components/common/StarRating';
import ItemCard from '../components/items/ItemCard';
import Button from '../components/common/Button';
import { mockUsers, mockItems, mockReviews } from '../data/mockData';
import { formatDate } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';

export default function UserProfile() {
  const { id } = useParams();
  const { user: currentUser } = useAuth();

  const profileUser = id === 'me' ? currentUser : mockUsers.find(u => u.id === id);
  if (!profileUser) return (
    <Layout>
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <span className="text-5xl mb-4">😕</span>
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-300">Utente non trovato</h2>
      </div>
    </Layout>
  );

  const listings = mockItems.filter(i => i.ownerId === profileUser.id);
  const reviews = mockReviews.filter(r => r.targetId === profileUser.id);
  const isMe = currentUser?.id === profileUser.id;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ── Profile header ── */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 overflow-hidden mb-6">
          {/* Cover */}
          <div className="h-28 bg-gradient-to-r from-primary-400 to-emerald-400 dark:from-primary-700 dark:to-emerald-700" />
          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-10 mb-4">
              <Avatar src={profileUser.avatar} name={profileUser.name} size="xl" />
              <div className="flex gap-2">
                {isMe ? (
                  <Button variant="secondary" size="sm">Modifica profilo</Button>
                ) : (
                  <>
                    <Link to="/chat">
                      <Button variant="secondary" size="sm">Contatta</Button>
                    </Link>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white">{profileUser.name}</h1>
                  {profileUser.verified && (
                    <span className="text-xs bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 px-2 py-0.5 rounded-full">✓ Verificato</span>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {profileUser.location}
                  </span>
                  <span>Membro da {profileUser.memberSince}</span>
                </div>
                {profileUser.bio && (
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-400 max-w-lg">{profileUser.bio}</p>
                )}
              </div>

              <div className="flex sm:flex-col gap-4 sm:gap-2 sm:items-end">
                <div className="text-center">
                  <StarRating rating={profileUser.rating} size="md" showValue={false} />
                  <p className="text-lg font-bold text-gray-900 dark:text-white">{profileUser.rating}</p>
                  <p className="text-xs text-gray-400">{profileUser.reviewCount} recensioni</p>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-5 pt-5 border-t border-gray-100 dark:border-gray-800">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{listings.length}</p>
                <p className="text-xs text-gray-400">Annunci</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{profileUser.responseRate}%</p>
                <p className="text-xs text-gray-400">Risposta</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{profileUser.responseTime}</p>
                <p className="text-xs text-gray-400">Tempo risposta</p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Listings ── */}
        {listings.length > 0 && (
          <section className="mb-8">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              Annunci di {isMe ? 'me' : profileUser.name.split(' ')[0]}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {listings.map(item => <ItemCard key={item.id} item={item} />)}
            </div>
          </section>
        )}

        {/* ── Reviews ── */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Recensioni ({reviews.length})
          </h2>
          {reviews.length > 0 ? (
            <div className="flex flex-col gap-4">
              {reviews.map(rv => (
                <div key={rv.id} className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5">
                  <div className="flex items-start gap-3">
                    <Avatar src={rv.author.avatar} name={rv.author.name} size="sm" />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <Link to={`/profile/${rv.author.id}`} className="text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                          {rv.author.name}
                        </Link>
                        <span className="text-xs text-gray-400">{formatDate(rv.createdAt)}</span>
                      </div>
                      <StarRating rating={rv.rating} size="sm" showValue={false} />
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{rv.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-8 text-center text-sm text-gray-400">
              Nessuna recensione ancora.
            </div>
          )}
        </section>
      </div>
    </Layout>
  );
}
