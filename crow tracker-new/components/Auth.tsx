import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Lock, Hash, Mail, ShieldCheck, ArrowLeft, ScanLine, Trophy, Target, TrendingUp } from 'lucide-react';
import GlitchText from './ui/GlitchText';

interface AuthProps {
  onComplete: () => void;
  onBack: () => void;
}

const Auth: React.FC<AuthProps> = ({ onComplete, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [brawlTag, setBrawlTag] = useState('');

  // Simulate a "hacking" or "connection" progress bar
  useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + Math.random() * 15;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const endpoint = isLogin ? 'http://localhost:8080/api/login' : 'http://localhost:8080/api/register';
    const payload = isLogin
      ? { email, password }
      : { email, password, brawl_tag: brawlTag };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Authentication failed');
      }

      // Success
      if (isLogin) {
        // Store user/token if needed
        console.log('Login success:', data);
        localStorage.setItem('user', JSON.stringify(data));
      }

      onComplete();

    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-deepBlack text-white flex flex-col lg:flex-row overflow-hidden relative">

      {/* --- LEFT SIDE: PERSUASION & VISUALS (Hidden on mobile, block on lg) --- */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden bg-[#0a0a0a] border-r border-white/10">

        {/* Dynamic Background Elements */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 opacity-[0.1]"
            style={{
              backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />
          <motion.div
            animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon/10 rounded-full blur-[100px]"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 mt-10">
          <div className="inline-flex items-center gap-2 border border-neon/30 bg-neon/5 px-4 py-2 rounded-full mb-8">
            <div className="w-2 h-2 bg-neon rounded-full animate-pulse" />
            <span className="text-neon font-mono text-xs uppercase tracking-widest">Join 500k+ Pros</span>
          </div>

          <h1 className="font-display text-7xl uppercase leading-none tracking-tighter mb-6">
            Unlock the <br />
            <GlitchText text="God Mode" className="text-neon" /> <br />
            Analytics.
          </h1>

          <p className="font-sans text-gray-400 text-lg max-w-md leading-relaxed">
            Stop drafting blindly. Get real-time counter-pick suggestions, map heatmaps, and AI-driven coaching tailored to your playstyle.
          </p>
        </div>

        {/* 3D Floating Cards */}
        <div className="relative z-10 flex-1 flex items-center justify-center perspective-1000">
          <motion.div
            animate={{ y: [0, -15, 0], rotateX: [10, 15, 10], rotateY: [-10, -5, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-80 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl transform rotate-12 translate-x-10"
          >
            <div className="flex justify-between items-center mb-4">
              <span className="font-mono text-xs uppercase text-gray-400">Rank Prediction</span>
              <TrendingUp className="text-neon" size={20} />
            </div>
            <div className="text-4xl font-display text-white mb-2">Master I</div>
            <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "84%" }}
                transition={{ delay: 0.5, duration: 1.5 }}
                className="h-full bg-neon"
              />
            </div>
            <div className="mt-2 text-right text-xs font-mono text-neon">84% Probability</div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0], rotateX: [5, 10, 5], rotateZ: [-5, 5, -5] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute left-10 bottom-20 w-64 bg-deepBlack border border-neon/50 rounded-2xl p-5 shadow-[0_0_30px_rgba(204,255,0,0.1)]"
          >
            <div className="flex items-center gap-3 mb-3">
              <Target className="text-neon" size={20} />
              <span className="font-bold uppercase text-sm">Draft Tip</span>
            </div>
            <p className="text-sm text-gray-300 leading-tight">
              Enemy picked <span className="text-white font-bold">Piper</span> on Shooting Star. Recommend <span className="text-neon">Nani</span> or <span className="text-neon">Mandy</span>.
            </p>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center gap-6 text-xs font-mono text-gray-500 uppercase">
          <span>© 2024 Crow Tracker</span>
          <span>•</span>
          <span>Secure SSL Encryption</span>
        </div>
      </div>


      {/* --- RIGHT SIDE: LOGIN FORM --- */}
      <div className="w-full lg:w-1/2 relative flex flex-col justify-center items-center p-6 md:p-12 bg-deepBlack">

        {/* Mobile Background Decoration */}
        <div className="lg:hidden absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-neon/10 rounded-full blur-[80px]" />
        </div>

        <button
          onClick={onBack}
          className="absolute top-8 left-8 md:left-12 flex items-center gap-2 text-gray-500 hover:text-white transition-colors group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-mono text-xs uppercase tracking-widest">Back to Home</span>
        </button>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="mb-10 text-center lg:text-left">
            <div className="inline-block p-3 rounded-xl bg-white/5 border border-white/10 mb-6">
              <Trophy className="text-neon w-8 h-8" />
            </div>
            <h2 className="text-4xl font-display uppercase tracking-tighter text-white mb-2">
              {isLogin ? 'Welcome Back' : 'Claim Your Profile'}
            </h2>
            <p className="text-gray-400">
              {isLogin ? 'Enter your credentials to access the dashboard.' : 'Start tracking your scrims and ladder games today.'}
            </p>
            {error && (
              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-500 text-sm font-mono">
                Error: {error}
              </div>
            )}
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-1">
            <div className="flex relative">
              <motion.div
                layout
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                className={`absolute top-0 bottom-0 w-1/2 bg-white/10 rounded-2xl border border-white/5 shadow-lg ${isLogin ? 'left-0' : 'left-1/2'}`}
              />
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-4 text-center font-display uppercase tracking-wider relative z-10 transition-colors text-sm ${isLogin ? 'text-white' : 'text-gray-500 hover:text-white'}`}
              >
                Log In
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-4 text-center font-display uppercase tracking-wider relative z-10 transition-colors text-sm ${!isLogin ? 'text-white' : 'text-gray-500 hover:text-white'}`}
              >
                Sign Up
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 mt-8">
            <AnimatePresence mode="popLayout">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0, overflow: 'hidden' }}
                  animate={{ opacity: 1, height: 'auto', overflow: 'visible' }}
                  exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                >
                  <div className="group">
                    <label className="font-mono text-[10px] uppercase text-gray-500 tracking-widest mb-2 block group-focus-within:text-neon transition-colors">Player Tag #</label>
                    <div className="relative">
                      <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-neon transition-colors" size={18} />
                      <input
                        type="text"
                        placeholder="9QLU82"
                        value={brawlTag}
                        onChange={(e) => setBrawlTag(e.target.value)}
                        className="w-full bg-transparent border-b-2 border-white/20 p-4 pl-12 text-white font-mono placeholder:text-gray-700 focus:outline-none focus:border-neon focus:bg-white/5 transition-all uppercase"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="group">
              <label className="font-mono text-[10px] uppercase text-gray-500 tracking-widest mb-2 block group-focus-within:text-neon transition-colors">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-neon transition-colors" size={18} />
                <input
                  type="email"
                  placeholder="pro@crowtracker.gg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-white/20 p-4 pl-12 text-white font-mono placeholder:text-gray-700 focus:outline-none focus:border-neon focus:bg-white/5 transition-all"
                  required
                />
              </div>
            </div>

            <div className="group">
              <label className="font-mono text-[10px] uppercase text-gray-500 tracking-widest mb-2 block group-focus-within:text-neon transition-colors">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-neon transition-colors" size={18} />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-white/20 p-4 pl-12 text-white font-mono placeholder:text-gray-700 focus:outline-none focus:border-neon focus:bg-white/5 transition-all"
                  required
                />
              </div>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <a href="#" className="text-xs font-mono uppercase text-gray-500 hover:text-neon transition-colors">Forgot Password?</a>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="mt-4 w-full bg-neon text-black font-display text-xl uppercase py-5 hover:bg-white transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 group relative overflow-hidden clip-path-slant"
            >
              {isLoading ? (
                <div className="flex items-center gap-3 font-mono text-sm">
                  <ScanLine className="animate-spin" size={18} />
                  <span>Authenticating {Math.floor(progress)}%</span>
                </div>
              ) : (
                <>
                  <span className="relative z-10">{isLogin ? 'Enter Dashboard' : 'Initialize Profile'}</span>
                  <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-deepBlack px-2 text-gray-600 font-mono">Or continue with</span></div>
            </div>

            <button className="w-full flex items-center justify-center gap-3 bg-[#2d62c2]/10 border border-[#2d62c2]/50 text-[#2d62c2] py-4 font-bold text-sm hover:bg-[#2d62c2] hover:text-white transition-all group rounded-xl">
              <ShieldCheck size={18} />
              <span className="font-mono uppercase tracking-wider">Supercell ID</span>
            </button>

          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Auth;