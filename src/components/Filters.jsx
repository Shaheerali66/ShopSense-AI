import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Star, DollarSign, Store, ChevronDown, X } from 'lucide-react';

const DOMESTIC_MARKETS  = ['All', 'Daraz', 'Shophive', 'Telemart', 'iShopping', 'OLX'];
const INTERNATIONAL_MARKETS = ['All', 'Amazon', 'eBay', 'AliExpress', 'Walmart', 'Best Buy', 'Target'];

export default function Filters({ mode, filters, onChange }) {
  const [open, setOpen] = useState(false);
  const markets = mode === 'domestic' ? DOMESTIC_MARKETS : INTERNATIONAL_MARKETS;
  const currency = mode === 'domestic' ? 'PKR' : 'USD';

  const update = (key, val) => onChange({ ...filters, [key]: val });

  const activeCount = Object.entries(filters).filter(([k, v]) => v && v !== 'all' && v !== '' && v !== 0).length;

  const reset = () => onChange({ minRating: 0, minPrice: '', maxPrice: '', marketplace: 'all' });

  return (
    <div className="relative">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setOpen(!open)}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border font-semibold text-sm transition-all duration-300 ${
            open || activeCount > 0
              ? 'bg-pink-500 text-white border-pink-500 shadow-lg shadow-pink-300/30'
              : 'bg-white border-pink-200 text-pink-600 hover:border-pink-400 hover:bg-pink-50'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {activeCount > 0 && (
            <span className="bg-white/30 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {activeCount}
            </span>
          )}
          <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>

        {activeCount > 0 && (
          <button onClick={reset} className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-400 transition-colors">
            <X className="w-3 h-3" /> Clear
          </button>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="absolute top-12 left-0 z-30 glass-card p-6 w-80 sm:w-96 shadow-2xl shadow-pink-100/50"
          >
            <div className="space-y-5">
              {/* Rating */}
              <div>
                <p className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-3">
                  <Star className="w-4 h-4 text-pink-500" /> Minimum Rating
                </p>
                <div className="flex gap-2 flex-wrap">
                  {[0, 3, 3.5, 4, 4.5, 5].map(r => (
                    <button
                      key={r}
                      onClick={() => update('minRating', r)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                        filters.minRating === r
                          ? 'bg-pink-500 text-white border-pink-500'
                          : 'bg-white border-pink-100 text-gray-600 hover:border-pink-300'
                      }`}
                    >
                      {r === 0 ? 'Any' : `${r}★+`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price range */}
              <div>
                <p className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-3">
                  <DollarSign className="w-4 h-4 text-pink-500" /> Price Range ({currency})
                </p>
                <div className="flex gap-3 items-center">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice || ''}
                    onChange={e => update('minPrice', e.target.value ? Number(e.target.value) : '')}
                    className="input-base text-sm py-2 flex-1"
                  />
                  <span className="text-gray-400 text-sm">—</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice || ''}
                    onChange={e => update('maxPrice', e.target.value ? Number(e.target.value) : '')}
                    className="input-base text-sm py-2 flex-1"
                  />
                </div>
              </div>

              {/* Marketplace */}
              <div>
                <p className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-3">
                  <Store className="w-4 h-4 text-pink-500" /> Marketplace
                </p>
                <div className="flex flex-wrap gap-2">
                  {markets.map(m => {
                    const val = m.toLowerCase() === 'all' ? 'all' : m;
                    return (
                      <button
                        key={m}
                        onClick={() => update('marketplace', val)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all duration-200 ${
                          (filters.marketplace || 'all') === val
                            ? 'bg-pink-500 text-white border-pink-500'
                            : 'bg-white border-pink-100 text-gray-600 hover:border-pink-300'
                        }`}
                      >
                        {m}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="w-full btn-primary justify-center text-sm py-2.5"
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
