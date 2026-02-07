import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Search, Shield, Server, CheckCircle, AlertCircle, ArrowRight, Database } from 'lucide-react';
import GlitchText from './ui/GlitchText';

interface OnboardingProps {
  onComplete: () => void;
}

// Simulated Top 16 Database
const TOP_TEAMS_DB: Record<string, { name: string; tag: string; rank: number; logo: string }[]> = {
  'SA': [
    { name: 'CROW ESPORTS', tag: 'CRW', rank: 1, logo: 'https://picsum.photos/100/100?random=1' },
    { name: 'QLASH', tag: 'QLS', rank: 2, logo: 'https://picsum.photos/100/100?random=2' },
    { name: 'FUT ESPORTS', tag: 'FUT', rank: 3, logo: 'https://picsum.photos/100/100?random=3' },
    { name: 'REVENANT', tag: 'RVT', rank: 4, logo: 'https://picsum.photos/100/100?random=4' },
  ],
  'NA': [
    { name: 'TRIBE GAMING', tag: 'TRB', rank: 1, logo: 'https://picsum.photos/100/100?random=5' },
    { name: 'STMN', tag: 'STM', rank: 2, logo: 'https://picsum.photos/100/100?random=6' },
    { name: 'LUMINOSITY', tag: 'LG', rank: 3, logo: 'https://picsum.photos/100/100?random=7' },
  ],
  'EMEA': [
    { name: 'ZETA DIVISION', tag: 'ZETA', rank: 1, logo: 'https://picsum.photos/100/100?random=8' },
    { name: 'SK GAMING', tag: 'SK', rank: 2, logo: 'https://picsum.photos/100/100?random=9' },
    { name: 'TOTEM', tag: 'TTM', rank: 3, logo: 'https://picsum.photos/100/100?random=10' },
  ],
  'EA': [
    { name: 'CRAZY RACCOON', tag: 'CR', rank: 1, logo: 'https://picsum.photos/100/100?random=11' },
    { name: 'REJECT', tag: 'RC', rank: 2, logo: 'https://picsum.photos/100/100?random=12' },
  ]
};

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [region, setRegion] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTeam, setSelectedTeam] = useState<any | null>(null);
  const [manualEntry, setManualEntry] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  // Manual Form State
  const [customTeamName, setCustomTeamName] = useState('');
  const [customTeamTag, setCustomTeamTag] = useState('');

  const handleRegionSelect = (r: string) => {
    setRegion(r);
    setIsScanning(true);
    // Simulate DB Fetch
    setTimeout(() => {
        setIsScanning(false);
        setStep(2);
    }, 1500);
  };

  const handleFinalize = () => {
    setIsScanning(true); // Re-use scanning for "Saving"
    setTimeout(() => {
        onComplete();
    }, 2000);
  };

  const filteredTeams = region && TOP_TEAMS_DB[region] 
    ? TOP_TEAMS_DB[region].filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <div className="min-h-screen bg-deepBlack text-white flex flex-col items-center justify-center relative overflow-hidden p-6">
      
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20" 
         style={{ 
             backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', 
             backgroundSize: '40px 40px' 
         }} 
      />
      
      {/* Header Progress */}
      <div className="absolute top-10 w-full max-w-2xl px-6 flex items-center justify-between z-10">
         <div className="flex flex-col">
             <span className="text-neon font-mono text-xs uppercase tracking-widest">System Initialization</span>
             <h2 className="font-display text-xl uppercase">Team Configuration</h2>
         </div>
         <div className="flex gap-2">
             {[1, 2, 3].map(i => (
                 <div key={i} className={`h-1 w-8 rounded-full transition-colors ${step >= i ? 'bg-neon' : 'bg-gray-800'}`} />
             ))}
         </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* --- STEP 1: REGION SELECT --- */}
        {step === 1 && !isScanning && (
            <motion.div 
                key="step1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-4xl z-10 text-center"
            >
                <div className="mb-12">
                   <h1 className="font-display text-4xl md:text-5xl uppercase mb-4">Select Competitive Region</h1>
                   <p className="text-gray-400 font-mono">Establish server connection for local leaderboard synchronization.</p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {['SA', 'NA', 'EMEA', 'EA'].map((r) => (
                        <button 
                           key={r}
                           onClick={() => handleRegionSelect(r)}
                           className="group relative bg-white/5 border border-white/10 hover:border-neon hover:bg-neon/5 p-8 rounded-2xl transition-all duration-300 flex flex-col items-center gap-4"
                        >
                            <div className="w-16 h-16 rounded-full bg-black flex items-center justify-center border border-gray-700 group-hover:border-neon group-hover:shadow-[0_0_15px_rgba(204,255,0,0.4)] transition-all">
                                <Globe className="text-gray-400 group-hover:text-neon" size={24} />
                            </div>
                            <span className="font-display text-2xl uppercase">{r}</span>
                            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest group-hover:text-neon">Connect Node</span>
                        </button>
                    ))}
                </div>
            </motion.div>
        )}

        {/* --- LOADING / SCANNING STATE --- */}
        {isScanning && (
            <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="z-10 flex flex-col items-center"
            >
                <div className="relative w-24 h-24 mb-8">
                    <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 border-4 border-neon/30 border-t-neon rounded-full"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Database className="text-neon animate-pulse" size={32} />
                    </div>
                </div>
                <GlitchText text={step === 1 ? "SCANNING REGIONAL DB..." : "INITIALIZING ROSTER..."} className="font-mono text-neon text-lg tracking-widest" />
                <p className="text-gray-500 text-xs mt-2 font-mono uppercase">Verifying Integrity Hash</p>
            </motion.div>
        )}

        {/* --- STEP 2: TEAM SELECTION --- */}
        {step === 2 && !isScanning && (
            <motion.div 
                key="step2"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="w-full max-w-3xl z-10"
            >
                {!manualEntry ? (
                    <>
                        <div className="text-center mb-8">
                           <h2 className="font-display text-3xl uppercase">Region: <span className="text-neon">{region}</span></h2>
                           <p className="text-gray-400 font-mono text-sm mt-2">We found the following Top 16 teams. Is this you?</p>
                        </div>

                        {/* Search Bar */}
                        <div className="relative mb-6">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                            <input 
                                type="text" 
                                placeholder="Search Team Name..." 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-black border border-white/20 rounded-xl py-4 pl-12 pr-4 text-white font-mono placeholder:text-gray-600 focus:outline-none focus:border-neon transition-colors"
                            />
                        </div>

                        {/* Team List */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2 mb-8 custom-scrollbar">
                            {filteredTeams.map((team, idx) => (
                                <button 
                                    key={idx}
                                    onClick={() => setSelectedTeam(team)}
                                    className={`flex items-center gap-4 p-4 rounded-xl border transition-all text-left group
                                        ${selectedTeam?.name === team.name 
                                            ? 'bg-neon text-black border-neon' 
                                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/30'}
                                    `}
                                >
                                    <img src={team.logo} alt={team.name} className="w-12 h-12 rounded-lg bg-black object-cover" />
                                    <div className="flex-1">
                                        <h4 className="font-display uppercase text-lg leading-none">{team.name}</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={`text-xs font-mono px-1.5 py-0.5 rounded font-bold ${selectedTeam?.name === team.name ? 'bg-black text-neon' : 'bg-white/10 text-gray-400'}`}>
                                                Rank #{team.rank}
                                            </span>
                                            <span className="font-mono text-xs opacity-70">Tag: {team.tag}</span>
                                        </div>
                                    </div>
                                    {selectedTeam?.name === team.name && <CheckCircle size={24} />}
                                </button>
                            ))}
                        </div>

                        <div className="flex flex-col items-center gap-4">
                            <button 
                                disabled={!selectedTeam}
                                onClick={handleFinalize}
                                className={`
                                    w-full max-w-sm py-4 rounded-full font-display uppercase tracking-wider transition-all
                                    ${selectedTeam 
                                        ? 'bg-neon text-black hover:scale-105 hover:shadow-[0_0_20px_rgba(204,255,0,0.5)]' 
                                        : 'bg-gray-800 text-gray-500 cursor-not-allowed'}
                                `}
                            >
                                Confirm Selection
                            </button>
                            
                            <button 
                                onClick={() => setManualEntry(true)}
                                className="text-gray-500 font-mono text-xs uppercase hover:text-white transition-colors border-b border-transparent hover:border-white pb-0.5"
                            >
                                My team is not listed (Register New)
                            </button>
                        </div>
                    </>
                ) : (
                    /* MANUAL ENTRY FORM */
                    <div className="bg-[#111] border border-white/10 p-8 rounded-2xl max-w-xl mx-auto">
                        <div className="flex items-center gap-3 mb-6 text-yellow-500 bg-yellow-500/10 p-4 rounded-lg border border-yellow-500/20">
                            <AlertCircle size={24} />
                            <div>
                                <h4 className="font-bold uppercase text-sm">Manual Registration</h4>
                                <p className="text-xs opacity-80">Teams outside Top 16 require manual verification for full features.</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block font-mono text-xs uppercase text-gray-500 mb-2">Team Name</label>
                                <input 
                                    type="text" 
                                    value={customTeamName}
                                    onChange={(e) => setCustomTeamName(e.target.value)}
                                    placeholder="EX: DARK KNIGHTS"
                                    className="w-full bg-black border border-white/20 p-4 text-white rounded-lg focus:border-neon outline-none font-display uppercase"
                                />
                            </div>
                            <div>
                                <label className="block font-mono text-xs uppercase text-gray-500 mb-2">Team Tag (3-4 Chars)</label>
                                <input 
                                    type="text" 
                                    value={customTeamTag}
                                    onChange={(e) => setCustomTeamTag(e.target.value)}
                                    placeholder="DK"
                                    maxLength={4}
                                    className="w-full bg-black border border-white/20 p-4 text-white rounded-lg focus:border-neon outline-none font-display uppercase"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 mt-8">
                            <button 
                                onClick={() => setManualEntry(false)}
                                className="flex-1 py-4 bg-transparent border border-white/20 text-white font-mono uppercase text-xs rounded-lg hover:bg-white/5"
                            >
                                Back to Search
                            </button>
                            <button 
                                onClick={handleFinalize}
                                disabled={!customTeamName || !customTeamTag}
                                className={`flex-1 py-4 font-display uppercase rounded-lg transition-all ${!customTeamName || !customTeamTag ? 'bg-gray-800 text-gray-500' : 'bg-white text-black hover:bg-neon'}`}
                            >
                                Register Team
                            </button>
                        </div>
                    </div>
                )}
            </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Bottom Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-black border-t border-white/10 flex items-center justify-between px-6 z-10">
          <div className="flex gap-4 font-mono text-[10px] text-gray-600 uppercase">
              <span>Status: Online</span>
              <span>Ping: 24ms</span>
          </div>
          <div className="text-[10px] font-mono text-neon animate-pulse uppercase">
             {step === 1 ? 'Waiting for Input...' : 'Secure Connection'}
          </div>
      </div>

    </div>
  );
};

export default Onboarding;