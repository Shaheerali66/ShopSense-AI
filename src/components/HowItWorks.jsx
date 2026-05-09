import { motion } from 'framer-motion';
import { Search, Cpu, LayoutGrid, Trophy } from 'lucide-react';

const steps = [
  { n: '01', icon: <Search className="w-6 h-6 text-pink-500" />, title: 'Enter Your Search', desc: 'Type any product and select Domestic or International search mode. Our AI parses your intent perfectly.' },
  { n: '02', icon: <Cpu className="w-6 h-6 text-pink-500" />, title: 'AI Aggregates Data', desc: 'The engine simultaneously queries 50+ marketplaces, normalizes data formats, prices, and currencies.' },
  { n: '03', icon: <LayoutGrid className="w-6 h-6 text-pink-500" />, title: 'Ranked Results Return', desc: 'Products are scored by our composite AI metric (rating, reviews, price, trustworthiness) and displayed.' },
  { n: '04', icon: <Trophy className="w-6 h-6 text-pink-500" />, title: 'Pick the Best Deal', desc: 'The top result gets an AI Best Choice crown. Filter, compare, and click Visit Store to buy instantly.' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 hero-mesh">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 border border-pink-100 text-pink-600 text-sm font-semibold mb-5">
            How It Works
          </div>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-gray-900 mb-4">
            From search to <span className="text-gradient">best deal</span>
            <br />in seconds
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 flex gap-5"
            >
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-pink-50 border border-pink-100 flex items-center justify-center relative">
                  {s.icon}
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-gradient-to-br from-pink-500 to-pink-700 rounded-full text-white text-xs font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
