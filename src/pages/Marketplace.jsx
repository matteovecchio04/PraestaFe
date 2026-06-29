import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ItemCard from '../components/items/ItemCard';
import { mockItems, categories } from '../data/mockData';

const sortOptions = [
  { value: 'rating', label: 'Più votati' },
  { value: 'price_asc', label: 'Prezzo crescente' },
  { value: 'price_desc', label: 'Prezzo decrescente' },
  { value: 'reviews', label: 'Più recensiti' },
];

export default function Marketplace() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [sort, setSort] = useState('rating');
  const [priceMax, setPriceMax] = useState(200);
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    let items = [...mockItems];
    if (search) items = items.filter(i => i.title.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()) || i.tags.some(t => t.includes(search.toLowerCase())));
    if (activeCategory !== 'all') items = items.filter(i => i.category === activeCategory);
    if (onlyAvailable) items = items.filter(i => i.available);
    items = items.filter(i => i.pricePerDay <= priceMax);
    if (sort === 'rating') items.sort((a, b) => b.rating - a.rating);
    else if (sort === 'price_asc') items.sort((a, b) => a.pricePerDay - b.pricePerDay);
    else if (sort === 'price_desc') items.sort((a, b) => b.pricePerDay - a.pricePerDay);
    else if (sort === 'reviews') items.sort((a, b) => b.reviewCount - a.reviewCount);
    return items;
  }, [search, activeCategory, sort, priceMax, onlyAvailable]);

  const handleSearch = (e) => {
    const v = e.target.value;
    setSearch(v);
    const next = new URLSearchParams(searchParams);
    v ? next.set('q', v) : next.delete('q');
    setSearchParams(next);
  };

  const handleCategory = (id) => {
    setActiveCategory(id);
    const next = new URLSearchParams(searchParams);
    id !== 'all' ? next.set('category', id) : next.delete('category');
    setSearchParams(next);
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Marketplace</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {filtered.length} oggetto{filtered.length !== 1 ? 'i' : ''} disponibil{filtered.length !== 1 ? 'i' : 'e'}
          </p>
        </div>

        {/* Search + filter row */}
        <div className="flex gap-3 mb-6">
          <div className="relative flex-1">
            <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              value={search}
              onChange={handleSearch}
              placeholder="Cerca oggetti…"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
            />
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="hidden sm:block px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 cursor-pointer"
          >
            {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <button
            onClick={() => setFilterOpen(o => !o)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filtri
          </button>
        </div>

        {/* Filter panel */}
        {filterOpen && (
          <div className="mb-6 p-5 bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                Prezzo max: €{priceMax}/giorno
              </label>
              <input
                type="range" min={5} max={200} step={5}
                value={priceMax}
                onChange={e => setPriceMax(Number(e.target.value))}
                className="w-full accent-primary-500"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>€5</span><span>€200</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input
                id="only-available"
                type="checkbox"
                checked={onlyAvailable}
                onChange={e => setOnlyAvailable(e.target.checked)}
                className="w-4 h-4 accent-primary-500 rounded"
              />
              <label htmlFor="only-available" className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer">
                Solo disponibili
              </label>
            </div>
            <div className="sm:hidden">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Ordina per</label>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm text-gray-700 dark:text-gray-300"
              >
                {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>
        )}

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-6">
          <button
            onClick={() => handleCategory('all')}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === 'all' ? 'bg-primary-500 text-white' : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300'}`}
          >
            Tutti
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => handleCategory(cat.id)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat.id ? 'bg-primary-500 text-white' : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-primary-300'}`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(item => <ItemCard key={item.id} item={item} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <span className="text-5xl mb-4">🔍</span>
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">Nessun risultato</h3>
            <p className="text-sm text-gray-400">Prova a modificare i filtri o a cercare qualcos'altro.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
