import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesSection from './components/FeaturesSection';
import HowItWorks from './components/HowItWorks';
import ResultsSection from './components/ResultsSection';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchMode,  setSearchMode]  = useState('international');
  const [authModal,   setAuthModal]   = useState(null); // null | 'login' | 'signup'

  const handleSearch = (query, mode) => {
    setSearchQuery(query);
    setSearchMode(mode);
  };

  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Navbar onAuthOpen={m => setAuthModal(m)} />

        <main>
          <Hero onSearch={handleSearch} />

          {/* Show results if search done, otherwise show landing content */}
          {searchQuery ? (
            <ResultsSection
              searchQuery={searchQuery}
              searchMode={searchMode}
            />
          ) : (
            <>
              <FeaturesSection />
              <HowItWorks />
            </>
          )}
        </main>

        <Footer />

        {/* Auth Modal */}
        <AnimatePresence>
          {authModal && (
            <AuthModal
              mode={authModal}
              onClose={() => setAuthModal(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </AuthProvider>
  );
}
