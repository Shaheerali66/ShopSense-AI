import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, ExternalLink, Sparkles, Star, ShieldCheck, Truck, Package,
  ChevronDown, ChevronUp, ThumbsUp, MessageSquare, Info, Tag, RotateCcw
} from 'lucide-react';

/* ─── helpers ──────────────────────────────────────────────────── */
function StarRating({ rating, size = 'sm' }) {
  const s = size === 'lg' ? 'text-xl' : 'text-sm';
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={`${s} ${i <= Math.floor(rating) ? 'star-filled' : 'star-empty'}`}>★</span>
      ))}
    </div>
  );
}

function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

/* Keep generateFAQs, remove generateReviews as we now extract them directly */
function generateFAQs(product) {
  return [
    { q: 'Is this product covered by a warranty?', a: `Yes, this ${product.condition === 'Brand New' || product.condition === 'Sealed Box' ? 'brand new' : product.condition.toLowerCase()} product includes a manufacturer warranty. Please check the seller's page on ${product.marketplace} for the exact warranty period.` },
    { q: 'What is the return policy?', a: 'Returns are accepted within 30 days of delivery for most items sold on verified marketplaces. The item must be in its original condition and packaging. Return shipping may or may not be covered depending on the seller.' },
    { q: 'Is this item authentic / genuine?', a: `${product.verified ? 'Yes — this listing is from a verified seller on ' + product.marketplace + ', which means authenticity has been confirmed through our credibility engine.' : 'This seller has not been verified by our system. We recommend checking buyer reviews and seller ratings directly on the marketplace before purchasing.'}` },
    { q: 'How long does shipping take?', a: `${product.freeShipping ? 'This item ships for free. Estimated delivery is 3-7 business days for standard shipping, or 1-2 days for express options.' : 'Shipping times vary by location. Standard delivery typically takes 5-10 business days. Express options may be available at checkout.'}` },
    { q: 'Can I track my order?', a: 'Yes, all orders from verified marketplace sellers include tracking. After purchase, you will receive a tracking number via email from the seller.' },
    { q: 'Is international shipping available?', a: 'International shipping availability depends on the marketplace and the specific seller. Check the product listing on the store page for shipping destinations.' },
  ];
}

/* ─── FAQ item ──────────────────────────────────────────────────── */
function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-300 ${open ? 'border-pink-200 shadow-sm' : 'border-gray-100'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-pink-50/50 transition-colors"
      >
        <span className="text-sm font-semibold text-gray-800 pr-4">{q}</span>
        {open ? <ChevronUp className="w-4 h-4 text-pink-500 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="px-5 pb-4 text-sm text-gray-500 leading-relaxed border-t border-pink-50">
              <p className="pt-3">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Main modal ────────────────────────────────────────────────── */
export default function ProductDetailModal({ product, onClose }) {
  const faqs    = generateFAQs(product);

  const specs = [
    { label: 'Condition',      value: product.condition },
    { label: 'Marketplace',    value: product.marketplace },
    { label: 'Availability',   value: product.inStock ? 'In Stock' : 'Out of Stock' },
    { label: 'Shipping',       value: product.freeShipping ? 'Free Shipping' : 'Paid Shipping' },
    { label: 'Seller Status',  value: product.verified ? 'Verified Seller' : 'Standard Seller' },
    { label: 'Currency',       value: product.currency },
  ];

  const ratingBreakdown = [5,4,3,2,1].map(s => ({
    stars: s,
    pct: s === 5 ? 52 : s === 4 ? 27 : s === 3 ? 12 : s === 2 ? 6 : 3,
  }));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-8 modal-overlay overflow-y-auto"
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 30 }}
          transition={{ type: 'spring', duration: 0.45 }}
          className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl shadow-pink-200/30 overflow-hidden mb-8"
        >
          {/* Header */}
          <div className="relative h-56 sm:h-72 overflow-hidden bg-gradient-to-br from-pink-50 to-white">
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              className="w-full h-full object-cover"
              onError={e => { e.target.onerror = null; e.target.src = 'data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22400%22%20height%3D%22300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%23ffebf5%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20font-family%3D%22sans-serif%22%20font-size%3D%2220%22%20font-weight%3D%22bold%22%20text-anchor%3D%22middle%22%20fill%3D%22%23ff4da6%22%20dy%3D%22.3em%22%3EShopSense%20AI%3C%2Ftext%3E%3C%2Fsvg%3E'; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

            {/* Top badges */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              {product.aiBestChoice && (
                <div className="ai-badge text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                  <Sparkles className="w-3 h-3" /> AI Best Choice
                </div>
              )}
              {product.discount && (
                <div className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                  -{product.discount}% OFF
                </div>
              )}
            </div>

            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition-colors backdrop-blur-sm"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Price overlay */}
            <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
              <div>
                <p className="text-white/80 text-xs font-medium mb-1">Current Price</p>
                <p className="text-white font-display font-black text-3xl">{product.priceDisplay}</p>
                {product.originalPriceDisplay && (
                  <p className="text-white/60 text-sm line-through">{product.originalPriceDisplay}</p>
                )}
              </div>
              <div className="text-right">
                <StarRating rating={product.rating} size="lg" />
                <p className="text-white/80 text-xs mt-1">{product.reviews.toLocaleString()} reviews</p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8 space-y-8">
            {/* Title + marketplace */}
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="marketplace-badge">{product.marketplace}</span>
                {product.verified && (
                  <span className="text-xs text-green-600 flex items-center gap-1 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Seller
                  </span>
                )}
                {product.freeShipping && (
                  <span className="text-xs text-blue-500 flex items-center gap-1 font-semibold">
                    <Truck className="w-3.5 h-3.5" /> Free Shipping
                  </span>
                )}
              </div>
              <h1 className="font-display font-bold text-2xl text-gray-900 leading-tight mb-3">
                {product.title}
              </h1>
              <p className="text-gray-500 text-sm leading-relaxed">{product.description}</p>
            </div>

            {/* Visit Store CTA */}
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center text-base py-3.5 rounded-2xl"
            >
              Visit Store on {product.marketplace}
              <ExternalLink className="w-4 h-4" />
            </a>

            {/* Product specs */}
            <div>
              <h2 className="font-display font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-pink-500" /> Product Specifications
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {specs.map(s => (
                  <div key={s.label} className="p-3.5 rounded-xl bg-pink-50/60 border border-pink-100/80">
                    <p className="text-xs text-gray-400 font-medium mb-1">{s.label}</p>
                    <p className="text-sm font-semibold text-gray-800">{s.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              <Tag className="w-4 h-4 text-pink-400 mt-0.5" />
              {[product.condition, product.freeShipping ? 'Free Shipping' : null, product.verified ? 'Verified' : null, product.inStock ? 'In Stock' : 'Out of Stock']
                .filter(Boolean).map(t => (
                  <span key={t} className="text-xs px-3 py-1.5 rounded-full bg-pink-50 text-pink-600 border border-pink-100 font-medium">
                    {t}
                  </span>
                ))}
            </div>

            {/* Ratings breakdown */}
            <div>
              <h2 className="font-display font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-pink-500" /> Customer Ratings
              </h2>

              <div className="flex flex-col sm:flex-row gap-6 p-5 rounded-2xl bg-pink-50/40 border border-pink-100">
                <div className="text-center sm:border-r sm:border-pink-100 sm:pr-6">
                  <p className="font-display font-black text-5xl text-pink-600">{product.rating}</p>
                  <StarRating rating={product.rating} size="lg" />
                  <p className="text-xs text-gray-400 mt-1">{product.reviews.toLocaleString()} ratings</p>
                </div>
                <div className="flex-1 space-y-2">
                  {ratingBreakdown.map(({ stars, pct }) => (
                    <div key={stars} className="flex items-center gap-3">
                      <span className="text-xs text-gray-500 w-8 text-right">{stars}★</span>
                      <div className="flex-1 h-2 rounded-full bg-pink-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-pink-400 to-pink-600"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400 w-7">{pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="font-display font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                <RotateCcw className="w-5 h-5 text-pink-500" /> Frequently Asked Questions
              </h2>
              <div className="space-y-2">
                {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="pt-2 border-t border-pink-100">
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center text-base py-3.5 rounded-2xl"
              >
                Buy on {product.marketplace} — {product.priceDisplay}
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-xs text-center text-gray-400 mt-2">
                You'll be redirected to {product.marketplace}. ShopSense AI is not responsible for third-party transactions.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
