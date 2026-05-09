import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, Globe, Sparkles, ArrowRight, Zap, TrendingUp, Shield } from 'lucide-react';

const TRENDING = ['iPhone 15 Pro', 'Sony WH-1000XM5', 'MacBook Air M3', 'Samsung Galaxy S24', 'Nike Air Max', 'PS5 Controller'];

export default function Hero({ onSearch }) {
  const [query, setQuery]       = useState('');
  const [mode, setMode]         = useState('international');
  const [focused, setFocused]   = useState(false);
  const [location, setLocation] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (mode === 'domestic' && !location) {
      navigator.geolocation?.getCurrentPosition(
        pos => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude, label: 'Your location' }),
        () => setLocation({ label: 'Pakistan (default)' })
      );
    }
  }, [mode]);

  useEffect(() => {
    if (query.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=5`);
        const data = await res.json();
        setSuggestions(data.products.map(p => p.title));
      } catch (e) {
        // ignore errors for autocomplete
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSearch = () => {
    if (!query.trim()) return;
    onSearch(query.trim(), mode);
    setSuggestions([]);
  };

  const handleKey = e => { if (e.key === 'Enter') handleSearch(); };

  return (
    <section className="hero-mesh min-h-screen flex flex-col items-center justify-center pt-16 px-4 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-pink-300/20 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-200/15 rounded-full blur-3xl pointer-events-none" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-pink-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full mx-auto text-center relative z-10">
        {/* Pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 border border-pink-200 text-pink-600 text-sm font-semibold mb-8 shadow-sm"
        >
          <Sparkles className="w-4 h-4" />
          AI-Powered Product Discovery Engine
          <span className="flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-pink-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-600" />
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display font-black text-5xl sm:text-6xl lg:text-7xl text-gray-900 leading-tight mb-6"
        >
          Shop Smarter
          <br />
          <span className="text-gradient">with AI Intelligence</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          One search. Hundreds of marketplaces. Our AI compares prices, reviews &amp; credibility in real time — giving you the absolute best deal.
        </motion.p>

        {/* Search card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="glass-card p-4 sm:p-6 max-w-3xl mx-auto shadow-2xl shadow-pink-200/30 relative"
        >
          {/* Mode toggle */}
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="text-sm text-gray-500 font-medium">Search mode:</span>
            <div className="flex items-center gap-1 p-1 bg-pink-50 rounded-xl border border-pink-100">
              <ToggleBtn active={mode === 'domestic'} onClick={() => setMode('domestic')} icon={<MapPin className="w-3.5 h-3.5" />}>
                Domestic
              </ToggleBtn>
              <ToggleBtn active={mode === 'international'} onClick={() => setMode('international')} icon={<Globe className="w-3.5 h-3.5" />}>
                International
              </ToggleBtn>
            </div>
            {mode === 'domestic' && location && (
              <span className="text-xs text-pink-500 font-medium flex items-center gap-1">
                <MapPin className="w-3 h-3" />{location.label}
              </span>
            )}
          </div>

          {/* Search input container */}
          <div className="relative">
            <div className={`flex gap-3 search-input rounded-2xl border-2 transition-all duration-300 p-2 ${
              focused ? 'border-pink-400 bg-white shadow-lg' : 'border-pink-100 bg-white/60'
            }`}>
              <div className="flex-1 flex items-center gap-3 px-3">
                <Search className="w-5 h-5 text-pink-400 flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={handleKey}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder={mode === 'domestic' ? 'Search products locally (e.g. Samsung A55)' : 'Search anything globally (e.g. Sony WH-1000XM5)'}
                  className="flex-1 bg-transparent outline-none text-gray-800 text-base placeholder-gray-400 font-medium"
                />
                {query && (
                  <button onClick={() => setQuery('')} className="text-gray-400 hover:text-gray-600 transition-colors">×</button>
                )}
              </div>
              <button
                onClick={handleSearch}
                disabled={!query.trim()}
                className="btn-primary rounded-xl px-6 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 relative z-10"
              >
                <Search className="w-4 h-4 sm:hidden" />
                <span className="hidden sm:inline">Search with AI</span>
                <ArrowRight className="w-4 h-4 hidden sm:inline" />
              </button>
            </div>

            {/* Suggestions Dropdown */}
            <AnimatePresence>
              {suggestions.length > 0 && focused && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 right-0 mt-3 bg-white rounded-2xl shadow-xl shadow-pink-200/50 border border-pink-100 overflow-hidden z-50 text-left"
                >
                  {suggestions.map((s, i) => (
                    <button 
                      key={i}
                      onMouseDown={(e) => {
                         // use onMouseDown so it fires before onBlur collapses the menu
                         e.preventDefault();
                         setQuery(s);
                         onSearch(s, mode);
                         setSuggestions([]);
                      }}
                      className="w-full text-left px-5 py-3 hover:bg-pink-50 text-gray-700 text-[15px] font-medium border-b border-pink-50/60 last:border-b-0 flex items-center gap-3 transition-colors"
                    >
                      <Search className="w-4 h-4 text-pink-300" /> {s}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Trending */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-pink-400" /> Trending:
            </span>
            {TRENDING.map(t => (
              <button
                key={t}
                onClick={() => { setQuery(t); setTimeout(handleSearch, 0); }}
                className="text-xs px-3 py-1.5 rounded-full bg-pink-50 text-pink-600 border border-pink-100 hover:bg-pink-100 hover:border-pink-300 transition-all duration-200 font-medium"
              >
                {t}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-8"
        >
          {[
            { icon: <Zap className="w-5 h-5 text-pink-500" />, value: '50+', label: 'Marketplaces' },
            { icon: <TrendingUp className="w-5 h-5 text-pink-500" />, value: '2M+', label: 'Products Indexed' },
            { icon: <Shield className="w-5 h-5 text-pink-500" />, value: '99.2%', label: 'Accuracy Rate' },
          ].map(({ icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center">
                {icon}
              </div>
              <div className="text-left">
                <p className="font-display font-bold text-lg text-gray-900">{value}</p>
                <p className="text-xs text-gray-500">{label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ToggleBtn({ active, onClick, icon, children }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
        active
          ? 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-md shadow-pink-300/40'
          : 'text-gray-500 hover:text-pink-500'
      }`}
    >
      {icon}{children}
    </button>
  );
}
