import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, Trophy, Users, Crosshair, Map, Activity, 
  TrendingUp, AlertTriangle, Globe, Swords, Settings, 
  BarChart3, Search, ChevronRight, X, Zap, Skull, Shield
} from 'lucide-react';

interface DashboardProps {
  onBack: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'teams' | 'scrims'>('overview');
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null);

  // --- MOCK DATA ---
  const teamStats = {
    name: "CROW ESPORTS",
    tag: "#9QLU82",
    region: "EMEA",
    winRate: 84.2,
    totalMatches: 1240,
    earnings: "$145,000",
    rank: "Masters"
  };

  const globalTeams = [
    { rank: 1, name: "ZETA DIVISION", region: "APAC", winRate: 88.5, points: 1250, trend: "+2" },
    { rank: 2, name: "STMN Esports", region: "NA", winRate: 86.1, points: 1180, trend: "0" },
    { rank: 3, name: "SK Gaming", region: "EMEA", winRate: 84.9, points: 1120, trend: "-1" },
    { rank: 4, name: "CROW ESPORTS", region: "EMEA", winRate: 84.2, points: 1090, trend: "+5" }, // Our team
    { rank: 5, name: "Tribe Gaming", region: "NA", winRate: 83.7, points: 1050, trend: "-1" },
    { rank: 6, name: "Totem Esports", region: "EMEA", winRate: 81.2, points: 980, trend: "+1" },
  ];

  const roster = [
    { 
      name: "Sitenpo", 
      role: "Sniper", 
      image: "https://picsum.photos/100/100?random=201", 
      avgDmg: "85k",
      tag: "#8JY92Q",
      stats: { matches: 450, wins: 342, losses: 108, winRate: 76.0, kd: 3.2 },
      topBrawlers: [
        { name: "Piper", level: 11, matches: 150, winRate: 82, image: "https://picsum.photos/50/50?random=b1" },
        { name: "Belle", level: 11, matches: 98, winRate: 71, image: "https://picsum.photos/50/50?random=b2" },
        { name: "Angelo", level: 10, matches: 45, winRate: 68, image: "https://picsum.photos/50/50?random=b3" }
      ]
    },
    { 
      name: "Moyez", 
      role: "Tank", 
      image: "https://picsum.photos/100/100?random=202", 
      avgDmg: "42k",
      tag: "#2L99PQ",
      stats: { matches: 410, wins: 290, losses: 120, winRate: 70.7, kd: 1.8 },
      topBrawlers: [
        { name: "Meg", level: 11, matches: 200, winRate: 75, image: "https://picsum.photos/50/50?random=b4" },
        { name: "Frank", level: 11, matches: 80, winRate: 65, image: "https://picsum.photos/50/50?random=b5" },
        { name: "Buster", level: 11, matches: 60, winRate: 72, image: "https://picsum.photos/50/50?random=b6" }
      ]
    },
    { 
      name: "Drage", 
      role: "Support", 
      image: "https://picsum.photos/100/100?random=203", 
      avgDmg: "38k",
      tag: "#MX8821",
      stats: { matches: 520, wins: 400, losses: 120, winRate: 76.9, kd: 2.1 },
      topBrawlers: [
        { name: "Max", level: 11, matches: 180, winRate: 80, image: "https://picsum.photos/50/50?random=b7" },
        { name: "Byron", level: 11, matches: 110, winRate: 74, image: "https://picsum.photos/50/50?random=b8" },
        { name: "Gene", level: 11, matches: 90, winRate: 71, image: "https://picsum.photos/50/50?random=b9" }
      ]
    },
  ];

  const mapStats = [
    { name: "Shooting Star", mode: "Bounty", winRate: 92 },
    { name: "Kaboom Canyon", mode: "Heist", winRate: 78 },
    { name: "Double Swoosh", mode: "Gem Grab", winRate: 65 },
  ];

  // --- MENU CONFIG ---
  const menuItems = [
    { id: 'overview', label: 'My Team', icon: Users },
    { id: 'teams', label: 'Global Teams', icon: Globe },
    { id: 'scrims', label: 'Scrim Finder', icon: Swords },
    { id: 'meta', label: 'Meta Analysis', icon: BarChart3 },
  ];

  return (
    <div className="flex h-screen bg-offWhite text-black font-sans overflow-hidden">
      
      {/* --- SIDEBAR NAVIGATION --- */}
      <aside className="w-20 md:w-64 bg-deepBlack text-white flex-shrink-0 flex flex-col border-r-2 border-white/10 z-20 transition-all duration-300">
        <div className="p-6 flex items-center gap-3 border-b border-white/10 h-20">
          <div className="w-8 h-8 bg-neon rounded-full flex items-center justify-center flex-shrink-0">
            <div className="w-3 h-3 bg-black rounded-full" />
          </div>
          <span className="font-display font-black text-xl tracking-tighter uppercase hidden md:block">Crow</span>
        </div>

        <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`
                group flex items-center gap-4 p-3 rounded-xl transition-all duration-300 w-full
                ${activeTab === item.id 
                  ? 'bg-neon text-black font-bold shadow-[0_0_15px_rgba(204,255,0,0.3)]' 
                  : 'text-gray-400 hover:bg-white/10 hover:text-white'}
              `}
            >
              <item.icon size={20} className={activeTab === item.id ? "text-black" : "group-hover:text-neon"} />
              <span className="hidden md:block uppercase text-sm tracking-wider">{item.label}</span>
              {activeTab === item.id && (
                <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-black hidden md:block" />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button 
            onClick={onBack}
            className="flex items-center gap-4 p-3 text-gray-500 hover:text-red-400 transition-colors w-full"
          >
            <ArrowLeft size={20} />
            <span className="hidden md:block uppercase text-xs font-bold tracking-widest">Exit Dashboard</span>
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Top Header */}
        <header className="h-20 bg-white border-b-2 border-black flex items-center justify-between px-8 flex-shrink-0 z-10">
          <div className="flex items-center gap-4">
             <h2 className="font-display text-2xl uppercase tracking-tighter">
               {menuItems.find(i => i.id === activeTab)?.label}
             </h2>
             {activeTab === 'overview' && (
               <span className="bg-black text-neon px-2 py-0.5 text-[10px] font-bold uppercase rounded-sm animate-pulse">
                 Live Feed
               </span>
             )}
          </div>
          <div className="flex items-center gap-6">
             <div className="hidden md:flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full border border-gray-200">
                <Search size={16} className="text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search player or team..." 
                  className="bg-transparent text-sm font-medium outline-none placeholder:text-gray-400 w-48"
                />
             </div>
             <div className="w-10 h-10 rounded-full bg-black border-2 border-neon overflow-hidden">
                <img src="https://picsum.photos/100/100?random=999" alt="User" className="w-full h-full object-cover" />
             </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8 bg-offWhite scrollbar-hide">
          <AnimatePresence mode="wait">
            
            {/* --- VIEW: OVERVIEW (My Team) --- */}
            {activeTab === 'overview' && (
              <motion.div 
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="max-w-7xl mx-auto"
              >
                {/* Team Header Banner */}
                <div className="bg-black text-white rounded-[2rem] p-8 mb-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-neon/20 rounded-full blur-[80px]" />
                  <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-6">
                    <div>
                      <div className="flex gap-3 mb-4">
                        <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-mono uppercase">{teamStats.region}</span>
                        <span className="bg-neon text-black px-3 py-1 rounded-lg text-xs font-mono font-bold uppercase">{teamStats.rank}</span>
                      </div>
                      <h1 className="font-display text-5xl md:text-7xl uppercase leading-[0.9] tracking-tighter mb-2">
                        {teamStats.name}
                      </h1>
                      <p className="font-mono text-gray-400">{teamStats.tag}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-mono text-gray-400 uppercase tracking-widest mb-1">Season Earnings</p>
                       <p className="font-display text-4xl text-neon">{teamStats.earnings}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* KPI 1 */}
                  <div className="md:col-span-4 bg-white p-6 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <Activity className="text-gray-400" />
                      <span className="text-green-600 font-bold text-sm bg-green-100 px-2 py-1 rounded-full">+2.4%</span>
                    </div>
                    <p className="text-gray-500 font-mono text-xs uppercase mb-1">Win Rate</p>
                    <p className="font-display text-5xl">{teamStats.winRate}%</p>
                  </div>

                  {/* KPI 2 */}
                  <div className="md:col-span-4 bg-white p-6 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
                    <div className="flex justify-between items-start mb-4">
                      <Crosshair className="text-gray-400" />
                      <span className="text-black font-bold text-sm bg-neon px-2 py-1 rounded-full">High</span>
                    </div>
                    <p className="text-gray-500 font-mono text-xs uppercase mb-1">Matches Played</p>
                    <p className="font-display text-5xl">{teamStats.totalMatches}</p>
                  </div>

                  {/* KPI 3 - AI Insight */}
                  <div className="md:col-span-4 bg-black text-white p-6 rounded-3xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(204,255,0,1)]">
                    <div className="flex items-center gap-2 mb-4 text-neon">
                       <AlertTriangle size={18} />
                       <span className="font-bold uppercase text-xs tracking-wider">Coach AI</span>
                    </div>
                    <p className="text-sm leading-relaxed text-gray-300 font-medium">
                      Win rate drops 15% against <span className="text-white font-bold">Tank</span> comps on Hot Zone. Suggest banning <span className="text-neon border-b border-neon">Frank</span>.
                    </p>
                  </div>

                  {/* Roster */}
                  <div className="md:col-span-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-display text-xl uppercase">Active Roster</h3>
                      <button className="text-xs font-bold uppercase border-b-2 border-black hover:text-neon hover:border-neon transition-colors">Manage</button>
                    </div>
                    <div className="space-y-3">
                      {roster.map((player, idx) => (
                        <div 
                          key={idx} 
                          onClick={() => setSelectedPlayer(player)}
                          className="bg-white border border-gray-200 p-4 rounded-2xl flex items-center justify-between hover:border-black hover:shadow-lg transition-all cursor-pointer group"
                        >
                          <div className="flex items-center gap-4">
                            <img src={player.image} className="w-10 h-10 rounded-full bg-gray-100 border border-black" alt={player.name} />
                            <div>
                               <p className="font-bold uppercase font-display text-lg leading-none">{player.name}</p>
                               <p className="text-xs text-gray-500 font-mono uppercase">{player.role}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-8">
                             <div className="text-right hidden sm:block">
                                <p className="text-[10px] text-gray-400 uppercase">Avg Dmg</p>
                                <p className="font-bold font-mono">{player.avgDmg}</p>
                             </div>
                             <ChevronRight className="text-gray-300 group-hover:text-black transition-colors" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Maps */}
                  <div className="md:col-span-4">
                    <h3 className="font-display text-xl uppercase mb-6">Best Maps</h3>
                    <div className="flex flex-col gap-3">
                      {mapStats.map((map, idx) => (
                        <div key={idx} className="bg-white border border-gray-200 p-4 rounded-xl">
                          <div className="flex justify-between mb-2">
                            <span className="font-bold uppercase text-xs">{map.name}</span>
                            <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded uppercase font-bold">{map.mode}</span>
                          </div>
                          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                             <div style={{ width: `${map.winRate}%` }} className="h-full bg-black rounded-full" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* --- VIEW: TEAMS (Global Leaderboard) --- */}
            {activeTab === 'teams' && (
              <motion.div
                key="teams"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="max-w-7xl mx-auto"
              >
                 <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                    <div>
                      <h2 className="font-display text-4xl md:text-5xl uppercase tracking-tighter">Global Rankings</h2>
                      <p className="text-gray-500 font-mono text-sm mt-2">Real-time competitive circuit data</p>
                    </div>
                    <div className="flex gap-2">
                       {['EMEA', 'NA', 'APAC', 'SA'].map(region => (
                         <button key={region} className="px-4 py-2 rounded-full border border-gray-300 text-xs font-bold hover:bg-black hover:text-white transition-colors uppercase">
                           {region}
                         </button>
                       ))}
                    </div>
                 </div>

                 <div className="bg-white rounded-[2rem] border-2 border-black overflow-hidden shadow-xl">
                    <div className="overflow-x-auto">
                       <table className="w-full text-left">
                          <thead className="bg-gray-50 border-b-2 border-black">
                             <tr>
                                <th className="p-6 font-mono text-xs uppercase text-gray-500 font-bold">Rank</th>
                                <th className="p-6 font-mono text-xs uppercase text-gray-500 font-bold">Team</th>
                                <th className="p-6 font-mono text-xs uppercase text-gray-500 font-bold hidden md:table-cell">Region</th>
                                <th className="p-6 font-mono text-xs uppercase text-gray-500 font-bold">Win Rate</th>
                                <th className="p-6 font-mono text-xs uppercase text-gray-500 font-bold">Points</th>
                                <th className="p-6 font-mono text-xs uppercase text-gray-500 font-bold text-right">Trend</th>
                             </tr>
                          </thead>
                          <tbody>
                             {globalTeams.map((team, idx) => (
                               <tr 
                                  key={idx} 
                                  className={`
                                    border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors cursor-pointer group
                                    ${team.name === teamStats.name ? 'bg-neon/10' : ''}
                                  `}
                               >
                                  <td className="p-6 font-display text-2xl w-24">#{team.rank}</td>
                                  <td className="p-6">
                                     <div className="flex items-center gap-3">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-xs
                                          ${team.name === teamStats.name ? 'bg-black' : 'bg-gray-400'}
                                        `}>
                                           {team.name.substring(0,2)}
                                        </div>
                                        <span className={`font-bold uppercase text-lg ${team.name === teamStats.name ? 'text-black' : 'text-gray-700'}`}>
                                          {team.name}
                                        </span>
                                        {team.name === teamStats.name && (
                                          <span className="bg-neon text-black text-[10px] px-2 py-0.5 rounded font-bold uppercase">You</span>
                                        )}
                                     </div>
                                  </td>
                                  <td className="p-6 hidden md:table-cell">
                                     <span className="bg-gray-200 px-2 py-1 rounded text-xs font-mono font-bold uppercase text-gray-600">{team.region}</span>
                                  </td>
                                  <td className="p-6 font-mono font-bold">{team.winRate}%</td>
                                  <td className="p-6 font-display text-xl">{team.points}</td>
                                  <td className="p-6 text-right">
                                     <span className={`
                                        font-bold font-mono text-sm px-2 py-1 rounded-full
                                        ${team.trend.startsWith('+') ? 'text-green-600 bg-green-100' : ''}
                                        ${team.trend.startsWith('-') ? 'text-red-600 bg-red-100' : ''}
                                        ${team.trend === '0' ? 'text-gray-500 bg-gray-100' : ''}
                                     `}>
                                       {team.trend === '0' ? '-' : team.trend}
                                     </span>
                                  </td>
                               </tr>
                             ))}
                          </tbody>
                       </table>
                    </div>
                 </div>
              </motion.div>
            )}

            {/* --- VIEW: Placeholder for other tabs --- */}
            {(activeTab === 'scrims' || activeTab === 'meta') && (
              <div className="flex flex-col items-center justify-center h-full text-center opacity-50">
                 <Settings size={48} className="mb-4 animate-spin-slow" />
                 <h3 className="font-display text-2xl uppercase">Module Under Construction</h3>
                 <p className="font-mono text-sm mt-2">Check back in patch v10.2</p>
              </div>
            )}

          </AnimatePresence>
        </div>

        {/* --- PLAYER DETAIL MODAL --- */}
        <AnimatePresence>
          {selectedPlayer && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPlayer(null)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />
              <motion.div 
                layoutId={`player-${selectedPlayer.name}`}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-deepBlack border-2 border-neon text-white rounded-[2rem] shadow-[0_0_50px_rgba(204,255,0,0.2)] w-full max-w-3xl overflow-hidden max-h-[90vh] overflow-y-auto"
              >
                 {/* Decorative Header Grid */}
                 <div className="h-32 bg-gradient-to-b from-neon/20 to-transparent relative p-6">
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.8)_1px,transparent_1px),linear-gradient(rgba(0,0,0,0.8)_1px,transparent_1px)] bg-[size:20px_20px] opacity-30" />
                    <button onClick={() => setSelectedPlayer(null)} className="absolute top-4 right-4 bg-black/50 hover:bg-white text-white hover:text-black rounded-full p-2 transition-colors z-20">
                      <X size={20} />
                    </button>
                    <div className="relative z-10 flex items-end gap-6 h-full translate-y-8">
                       <div className="w-24 h-24 rounded-full border-4 border-deepBlack bg-deepBlack shadow-xl overflow-hidden relative">
                          <img src={selectedPlayer.image} className="w-full h-full object-cover" />
                       </div>
                       <div className="mb-2">
                          <div className="flex items-center gap-2 mb-1">
                             <h2 className="font-display text-3xl uppercase leading-none">{selectedPlayer.name}</h2>
                             <span className="bg-neon text-black text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">{selectedPlayer.role}</span>
                          </div>
                          <p className="font-mono text-gray-400 text-sm tracking-wider">{selectedPlayer.tag}</p>
                       </div>
                    </div>
                 </div>

                 <div className="p-8 mt-4">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-center">
                           <div className="text-gray-500 text-[10px] font-mono uppercase mb-1">Total Matches</div>
                           <div className="font-display text-2xl text-white">{selectedPlayer.stats.matches}</div>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-center">
                           <div className="text-gray-500 text-[10px] font-mono uppercase mb-1">Win Rate</div>
                           <div className="font-display text-2xl text-neon">{selectedPlayer.stats.winRate}%</div>
                        </div>
                         <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-center">
                           <div className="text-gray-500 text-[10px] font-mono uppercase mb-1">Wins / Losses</div>
                           <div className="font-display text-xl text-white">
                              <span className="text-green-400">{selectedPlayer.stats.wins}</span> / <span className="text-red-400">{selectedPlayer.stats.losses}</span>
                           </div>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-4 rounded-xl text-center">
                           <div className="text-gray-500 text-[10px] font-mono uppercase mb-1">K/D Ratio</div>
                           <div className="font-display text-2xl text-white">{selectedPlayer.stats.kd}</div>
                        </div>
                    </div>

                    {/* Top Brawlers */}
                    <div>
                       <h3 className="font-display text-lg uppercase mb-4 flex items-center gap-2">
                         <Zap className="text-neon" size={20} />
                         Top Brawlers
                       </h3>
                       <div className="flex flex-col gap-3">
                          {selectedPlayer.topBrawlers.map((brawler: any, idx: number) => (
                             <div key={idx} className="flex items-center gap-4 bg-white/5 border border-white/10 p-3 rounded-xl hover:bg-white/10 transition-colors">
                                <div className="w-12 h-12 rounded-lg bg-black/50 border border-white/20 overflow-hidden relative">
                                   <img src={brawler.image} className="w-full h-full object-cover" />
                                   <div className="absolute bottom-0 right-0 bg-black text-[8px] px-1 font-bold text-white border-tl border-white/20">Lvl {brawler.level}</div>
                                </div>
                                <div className="flex-1">
                                   <div className="flex justify-between mb-1">
                                      <span className="font-bold uppercase text-sm">{brawler.name}</span>
                                      <span className="font-mono text-neon text-xs">{brawler.winRate}% WR</span>
                                   </div>
                                   <div className="w-full bg-black h-1.5 rounded-full overflow-hidden">
                                      <div style={{ width: `${brawler.winRate}%` }} className="h-full bg-white rounded-full" />
                                   </div>
                                   <div className="flex justify-between mt-1">
                                      <span className="text-[10px] text-gray-500 uppercase">{brawler.matches} Games</span>
                                   </div>
                                </div>
                             </div>
                          ))}
                       </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
                       <span className="text-[10px] font-mono text-gray-500 uppercase">Last updated: 2 mins ago</span>
                       <button className="flex items-center gap-2 text-neon text-xs font-bold uppercase hover:underline">
                          Full History <ArrowLeft size={14} className="rotate-180" />
                       </button>
                    </div>
                 </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
};

export default Dashboard;