import { motion } from 'framer-motion';
import { Zap, Globe, Shield, TrendingUp, Sparkles, Search, BarChart3, Repeat } from 'lucide-react';

const features = [
  {
    icon: <Zap className="w-6 h-6" />, title: 'Instant AI Aggregation', desc: 'Scans 50+ marketplaces simultaneously in under 2 seconds, delivering normalized results in a unified format.',
    size: 'col-span-2 md:col-span-1', bg: 'from-pink-500/10 to-pink-100/30',
  },
  {
    icon: <Globe className="w-6 h-6" />, title: 'Global + Local Search', desc: 'Toggle between domestic platforms (location-aware) and international marketplaces with a single click.',
    size: '', bg: 'from-purple-500/10 to-purple-100/20',
  },
  {
    icon: <Shield className="w-6 h-6" />, title: 'Trust Verification', desc: 'Every seller and product listing is verified through our credibility scoring engine.',
    size: '', bg: 'from-blue-500/10 to-blue-100/20',
  },
  {
    icon: <TrendingUp className="w-6 h-6" />, title: 'AI Ranking Engine', desc: 'Products are ranked by a composite score: ratings × reviews × price × seller credibility — no sponsored bias.',
    size: 'col-span-2 md:col-span-2', bg: 'from-pink-400/10 to-pink-50/30',
  },
  {
    icon: <BarChart3 className="w-6 h-6" />, title: 'Price Intelligence', desc: 'Real-time price comparison across currencies, shipping costs, and discount calculation.',
    size: '', bg: 'from-orange-400/10 to-orange-50/20',
  },
  {
    icon: <Repeat className="w-6 h-6" />, title: 'Smart Freshness', desc: 'Results are re-ranked live as market prices change, keeping deals always current.',
    size: '', bg: 'from-green-500/10 to-green-50/20',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 border border-pink-100 text-pink-600 text-sm font-semibold mb-5">
            <Sparkles className="w-4 h-4" /> Platform Features
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-gray-900 mb-4">
            Everything you need to<br /><span className="text-gradient">shop intelligently</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            ShopSense AI combines cutting-edge machine learning with real-time market data
            to give you an unfair advantage as a shopper.
          </p>
        </div>

        {/* Bento grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={itemVariants}
              className={`bento-card ${f.size} bg-gradient-to-br ${f.bg} border border-white`}
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center text-white mb-4 shadow-lg shadow-pink-300/30">
                {f.icon}
              </div>
              <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{f.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
