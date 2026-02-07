import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImpactMetrics from './components/ImpactMetrics';
import Features from './components/Features';
import ModernCarousel from './components/ModernCarousel';
import Instructors from './components/Instructors';
import Catalog from './components/Catalog';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import Onboarding from './components/Onboarding';
import { AnimatePresence, motion } from 'framer-motion';

type ViewState = 'landing' | 'auth' | 'onboarding' | 'dashboard';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('landing');

  // Simple smooth scroll behavior for anchor links
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href')?.substring(1);
        if (targetId) {
          document.getElementById(targetId)?.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  const handleLoginSuccess = () => {
    // Redirect to onboarding instead of dashboard directly
    setCurrentView('onboarding');
    window.scrollTo(0, 0);
  };

  const handleOnboardingComplete = () => {
    setCurrentView('dashboard');
    window.scrollTo(0, 0);
  };

  return (
    <div className="bg-white min-h-screen selection:bg-neon selection:text-black">
      <AnimatePresence mode="wait">
        
        {/* --- DASHBOARD VIEW --- */}
        {currentView === 'dashboard' && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <Dashboard onBack={() => setCurrentView('landing')} />
          </motion.div>
        )}

        {/* --- ONBOARDING VIEW --- */}
        {currentView === 'onboarding' && (
          <motion.div
            key="onboarding"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.4 }}
            className="relative z-50"
          >
            <Onboarding onComplete={handleOnboardingComplete} />
          </motion.div>
        )}

        {/* --- LANDING VIEW --- */}
        {currentView === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.5 }}
          >
            <Navbar onLoginClick={() => setCurrentView('auth')} />
            
            <main>
              <Hero onAnalyzeClick={() => setCurrentView('auth')} />
              <ImpactMetrics />
              <Features />
              <ModernCarousel />

              <div className="bg-neon py-4 overflow-hidden transform -skew-y-1 relative z-20 border-y-4 border-black">
                <div className="whitespace-nowrap flex animate-[scroll_20s_linear_infinite]">
                   {[...Array(10)].map((_, i) => (
                      <span key={i} className="text-black font-display text-4xl uppercase mx-8">
                        Ranked • Image Recognition • Win Rates • Meta Analysis •
                      </span>
                   ))}
                </div>
              </div>

              <Instructors />
              <Catalog />
              <FAQ />
            </main>

            <Footer />
          </motion.div>
        )}

        {/* --- AUTH PAGE (Full Screen) --- */}
        {currentView === 'auth' && (
           <motion.div
             key="auth"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             exit={{ opacity: 0, y: -20 }}
             transition={{ duration: 0.4 }}
             className="relative z-50"
           >
             <Auth 
               onComplete={handleLoginSuccess} 
               onBack={() => setCurrentView('landing')} 
             />
           </motion.div>
        )}
      </AnimatePresence>
      
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .text-stroke-black {
          -webkit-text-stroke: 2px black;
        }
      `}</style>
    </div>
  );
}

export default App;