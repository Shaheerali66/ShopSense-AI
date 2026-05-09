import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Truck, ShieldCheck, Lock, Eye } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AuthPromptModal from './AuthPromptModal';
import ProductDetailModal from './ProductDetailModal';

/* ─── Star rating ────────────────────────────────────────────── */
function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={`text-sm ${i <= Math.floor(rating) ? 'star-filled' : 'star-empty'}`}>★</span>
      ))}
    </div>
  );
}

function formatReviews(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

/* ─── Blurred / locked marketplace badge ────────────────────── */
function LockedMarketplaceBadge() {
  return (
    <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-gray-100 border border-gray-200">
      <Lock className="w-3 h-3 text-gray-400" />
      <span className="text-xs font-semibold text-gray-400 select-none">Hidden</span>
    </div>
  );
}

/* ─── ProductCard ────────────────────────────────────────────── */
export default function ProductCard({ product, index }) {
  const { user } = useAuth();
  const isLoggedIn = !!user;

  const [showAuthPrompt,  setShowAuthPrompt]  = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);

  const cardVariants = {
    hidden:  { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: Math.min(index * 0.04, 0.8) } },
  };

  /* What happens when user clicks "See Full Details" */
  const handleDetailsClick = () => {
    if (isLoggedIn) {
      setShowDetailModal(true);
    } else {
      setShowAuthPrompt(true);
    }
  };

  /* After successful signup/login via the prompt — open detail */
  const handleAuthSuccess = () => {
    setShowAuthPrompt(false);
    setShowDetailModal(true);
  };

  return (
    <>
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className={`product-card glass-card overflow-hidden flex flex-col relative group ${
          product.aiBestChoice ? 'ai-best-ring ring-2 ring-pink-400 ring-offset-2' : ''
        }`}
      >
        {/* AI Best Choice Badge */}
        {product.aiBestChoice && (
          <div className="absolute top-3 left-3 z-10 ai-badge text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
            <Sparkles className="w-3 h-3" /> AI Best Choice
          </div>
        )}

        {/* Discount badge */}
        {product.discount && (
          <div className="absolute top-3 right-3 z-10 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
            -{product.discount}%
          </div>
        )}

        {/* Image */}
        <div
          className="relative h-52 overflow-hidden bg-gradient-to-br from-pink-50 to-white flex items-center justify-center cursor-pointer"
          onClick={handleDetailsClick}
        >
          <img
            src={product.image}
            alt={product.title}
            referrerPolicy="no-referrer"
            crossOrigin="anonymous"
            loading="eager"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={e => { e.target.onerror = null; e.target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22400%22%20height%3D%22300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23ffebf5%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20font-family%3D%22sans-serif%22%20font-size%3D%2220%22%20font-weight%3D%22bold%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ff4da6%22%20dy%3D%22.3em%22%3EShopSense%20AI%3C%2Ftext%3E%3C%2Fsvg%3E'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Hover pill — only for logged-in users */}
          {isLoggedIn && (
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold shadow-lg bg-pink-600/80 backdrop-blur-sm">
                <Eye className="w-4 h-4" /> View Details
              </div>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-4 flex flex-col flex-1 gap-2">
          {/* Marketplace row — hidden for guests */}
          <div className="flex items-center justify-between">
            {isLoggedIn
              ? <span className="marketplace-badge">{product.marketplace}</span>
              : <LockedMarketplaceBadge />
            }
            <div className="flex items-center gap-1 text-xs text-gray-400">
              {product.verified    && <ShieldCheck className="w-3.5 h-3.5 text-green-500" />}
              {product.freeShipping && <Truck      className="w-3.5 h-3.5 text-blue-400"  />}
            </div>
          </div>

          {/* Title */}
          <h3
            className="text-sm font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-pink-600 transition-colors cursor-pointer"
            onClick={handleDetailsClick}
          >
            {product.title}
          </h3>

          {/* Description — always visible but truncated */}
          <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <StarRating rating={product.rating} />
            <span className="text-xs font-semibold text-gray-700">{product.rating}</span>
            <span className="text-xs text-gray-400">({formatReviews(product.reviews)})</span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-2 mt-auto pt-2">
            <span className="price-badge">{product.priceDisplay}</span>
            {product.originalPriceDisplay && (
              <span className="text-xs text-gray-400 line-through">{product.originalPriceDisplay}</span>
            )}
          </div>

          {/* Tags */}
          <div className="flex gap-1 flex-wrap">
            {!product.inStock && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-red-50 text-red-500 border border-red-100">Out of stock</span>
            )}
            {product.freeShipping && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-500 border border-blue-100">Free shipping</span>
            )}
            {product.verified && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-green-50 text-green-600 border border-green-100">Verified seller</span>
            )}
          </div>

          {/* ── Primary CTA ────────────────────────────────────── */}
          <button
            onClick={handleDetailsClick}
            className={`mt-2 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all duration-300 w-full ${
              product.aiBestChoice
                ? 'btn-primary'
                : 'border border-pink-200 text-pink-600 hover:bg-pink-50 hover:border-pink-400'
            }`}
          >
            {isLoggedIn ? (
              <>
                <Eye className="w-3.5 h-3.5" /> See Full Details
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5" /> Sign up to See Details
              </>
            )}
          </button>

          {/* Guest lock notice */}
          {!isLoggedIn && (
            <p className="text-center text-xs text-gray-400 mt-1">
              Marketplace &amp; store link locked —{' '}
              <button
                onClick={handleDetailsClick}
                className="text-pink-500 font-semibold hover:underline"
              >
                Sign up free
              </button>
            </p>
          )}
        </div>
      </motion.div>

      {/* Auth prompt popup */}
      <AnimatePresence>
        {showAuthPrompt && (
          <AuthPromptModal
            onClose={() => setShowAuthPrompt(false)}
            onSuccess={handleAuthSuccess}
          />
        )}
      </AnimatePresence>

      {/* Product detail modal (logged-in only) */}
      <AnimatePresence>
        {showDetailModal && (
          <ProductDetailModal
            product={product}
            onClose={() => setShowDetailModal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
