import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronLeft, ChevronRight, RefreshCw, ArrowUpDown, Globe, MapPin, Sparkles } from 'lucide-react';
import ProductCard from './ProductCard';
import SkeletonCard from './SkeletonCard';
import Filters from './Filters';
import { fetchProducts } from '../services/aggregator';

const ITEMS_PER_PAGE = 50;

const SORT_OPTIONS = [
  { value: 'ai',       label: 'AI Recommended' },
  { value: 'price_asc',  label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Highest Rated' },
];

export default function ResultsSection({ searchQuery, searchMode, onSearchChange }) {
  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(false);
  const [page, setPage]           = useState(1);
  const [sort, setSort]           = useState('ai');
  const [filters, setFilters]     = useState({ minRating: 0, minPrice: '', maxPrice: '', marketplace: 'all' });
  const [totalFetched, setTotal]  = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!searchQuery) return;
    load();
  }, [searchQuery, searchMode, filters]);

  const load = async () => {
    setLoading(true);
    setPage(1);
    try {
      const data = await fetchProducts(searchQuery, searchMode, filters);
      setProducts(data);
      setTotal(data.length);
    } finally {
      setLoading(false);
      setTimeout(() => sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  };

  const sorted = [...products].sort((a, b) => {
    if (sort === 'price_asc')  return a.price - b.price;
    if (sort === 'price_desc') return b.price - a.price;
    if (sort === 'rating')     return b.rating - a.rating;
    return (b.aiScore || 0) - (a.aiScore || 0);
  });

  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
  const paginated  = sorted.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const goPage = p => {
    setPage(p);
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!searchQuery) return null;

  return (
    <section id="results" ref={sectionRef} className="py-12 px-4 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Results header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display font-bold text-2xl text-gray-900">
              Results for <span className="text-gradient">"{searchQuery}"</span>
            </h2>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              {searchMode === 'domestic'
                ? <><MapPin className="w-4 h-4 text-pink-500" /> Domestic Search</>
                : <><Globe className="w-4 h-4 text-pink-500" /> International Search</>
              }
              {!loading && <span className="ml-2">— {totalFetched} products found</span>}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filters */}
            <Filters mode={searchMode} filters={filters} onChange={setFilters} />

            {/* Sort */}
            <div className="relative">
              <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-pink-400 pointer-events-none" />
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="pl-9 pr-4 py-2.5 rounded-xl border border-pink-200 bg-white text-sm font-semibold text-gray-700 focus:outline-none focus:ring-2 focus:ring-pink-300 cursor-pointer appearance-none"
              >
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            {/* Refresh */}
            <button
              onClick={load}
              disabled={loading}
              className="p-2.5 rounded-xl border border-pink-200 text-pink-500 hover:bg-pink-50 transition-colors disabled:opacity-50"
              title="Refresh results"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[...Array(12)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Results */}
        {!loading && paginated.length > 0 && (
          <>
            {/* AI Loading banner */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-50 to-white border border-pink-100 shadow-sm"
            >
              <Sparkles className="w-5 h-5 text-pink-500 flex-shrink-0" />
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-pink-600">ShopSense AI</span> analyzed {totalFetched} listings from multiple marketplaces. The <span className="font-semibold text-pink-600">AI Best Choice</span> is highlighted at the top.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {paginated.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => goPage(page - 1)}
                  disabled={page === 1}
                  className="p-2 rounded-xl border border-pink-200 text-pink-500 hover:bg-pink-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {[...Array(Math.min(totalPages, 7))].map((_, i) => {
                  let p2 = i + 1;
                  if (totalPages > 7) {
                    const start = Math.max(1, page - 3);
                    p2 = start + i;
                    if (p2 > totalPages) return null;
                  }
                  return (
                    <button
                      key={p2}
                      onClick={() => goPage(p2)}
                      className={`w-9 h-9 rounded-xl text-sm font-semibold transition-all duration-200 ${
                        page === p2
                          ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-md shadow-pink-300/30'
                          : 'border border-pink-200 text-gray-600 hover:border-pink-400 hover:text-pink-600'
                      }`}
                    >
                      {p2}
                    </button>
                  );
                })}

                <button
                  onClick={() => goPage(page + 1)}
                  disabled={page === totalPages}
                  className="p-2 rounded-xl border border-pink-200 text-pink-500 hover:bg-pink-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}

        {/* Empty */}
        {!loading && paginated.length === 0 && (
          <div className="text-center py-24">
            <div className="w-20 h-20 rounded-full bg-pink-50 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-pink-300" />
            </div>
            <h3 className="font-display font-bold text-xl text-gray-700 mb-2">No products found</h3>
            <p className="text-gray-400 text-sm mb-6">Try adjusting your filters or search for a different product.</p>
            <button onClick={() => setFilters({ minRating: 0, minPrice: '', maxPrice: '', marketplace: 'all' })} className="btn-primary">
              Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
