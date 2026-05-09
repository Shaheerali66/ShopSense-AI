import { Sparkles, Share2, Code2, Link2, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-500 to-pink-700 flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-gradient">ShopSense AI</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              The world's most intelligent product discovery engine. Built for shoppers who refuse to overpay.
            </p>
            <div className="flex gap-3">
              {[Share2, Code2, Link2].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/5 hover:bg-pink-500/20 hover:text-pink-400 flex items-center justify-center transition-all duration-300 text-gray-400">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            { title: 'Product', links: ['Features', 'How It Works', 'Pricing', 'Changelog', 'Roadmap'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press', 'Partners'] },
            { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR', 'Security'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="font-semibold text-sm text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-sm text-gray-400 hover:text-pink-400 transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <hr className="border-white/10 mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© 2026 ShopSense AI. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart className="w-3.5 h-3.5 text-pink-500" /> for smart shoppers worldwide
          </p>
        </div>
      </div>
    </footer>
  );
}
