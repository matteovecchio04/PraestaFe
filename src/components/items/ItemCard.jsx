import { Link } from 'react-router-dom';
import StarRating from '../common/StarRating';
import CategoryBadge from './CategoryBadge';

export default function ItemCard({ item }) {
  const { id, title, images, pricePerDay, location, rating, reviewCount, category, available } = item;

  return (
    <Link
      to={`/items/${id}`}
      className="group flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:shadow-lg hover:border-gray-200 dark:hover:border-gray-700 transition-all duration-200"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {!available && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <span className="bg-white/90 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
              Non disponibile
            </span>
          </div>
        )}
        <div className="absolute top-2 left-2">
          <CategoryBadge categoryId={category} />
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1.5 p-3 flex-1">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 leading-snug">
          {title}
        </h3>

        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {location}
        </div>

        <div className="flex items-center justify-between mt-auto pt-1">
          <StarRating rating={rating} showValue />
          <span className="text-xs text-gray-400 dark:text-gray-500">({reviewCount})</span>
        </div>

        <div className="flex items-baseline gap-1">
          <span className="text-base font-bold text-gray-900 dark:text-white">€{pricePerDay}</span>
          <span className="text-xs text-gray-400 dark:text-gray-500">/giorno</span>
        </div>
      </div>
    </Link>
  );
}
