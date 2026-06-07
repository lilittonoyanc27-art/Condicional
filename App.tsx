/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Gamepad2, Award, Sparkles, Volume2, Globe, HelpCircle, 
  Flame, CheckCircle, Search, Compass, ExternalLink, Calendar, Clock 
} from 'lucide-react';
import TheoryGuide from './TheoryGuide';
import GamesSuite from './GamesSuite';
import { playSound } from './utils';

export default function App() {
  const [activeMainTab, setActiveMainTab] = useState<'theory' | 'games' | 'progress'>('theory');
  const [points, setPoints] = useState<number>(0);
  const [completedGames, setCompletedGames] = useState<string[]>([]);
  const [currentTime, setCurrentTime] = useState<string>('2026-06-07 13:25:18');
  const [streakDays, setStreakDays] = useState<number>(3); // Standard fun starter streak

  // Keep a ticking clock matching metadata time
  useEffect(() => {
    const d = new Date('2026-06-07T13:25:18Z');
    const timer = setInterval(() => {
      d.setSeconds(d.getSeconds() + 1);
      const year = d.getUTCFullYear();
      const month = String(d.getUTCMonth() + 1).padStart(2, '0');
      const date = String(d.getUTCDate()).padStart(2, '0');
      const hours = String(d.getUTCHours()).padStart(2, '0');
      const mins = String(d.getUTCMinutes()).padStart(2, '0');
      const secs = String(d.getUTCSeconds()).padStart(2, '0');
      setCurrentTime(`${year}-${month}-${date} ${hours}:${mins}:${secs} UTC`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleScoreGained = (pointsToAdd: number) => {
    setPoints(prev => prev + pointsToAdd);
  };

  const handleGameCompleted = (gameId: string) => {
    if (!completedGames.includes(gameId)) {
      setCompletedGames(prev => [...prev, gameId]);
    }
  };

  const changeTab = (tab: 'theory' | 'games' | 'progress') => {
    playSound('click');
    setActiveMainTab(tab);
  };

  // Badges lists based on user points and games completed
  const badgesList = [
    { title: 'Իսպանախոս սկսնակ', desc: 'Մուտք գործեցիր Condicional-ի աշխարհ', cond: points >= 0, icon: '🇪🇸' },
    { title: 'Անկանոն բայերի հաղթող', desc: 'Ավարտեցիր անկանոնների գլուխկոտրուկը', cond: completedGames.includes('g2'), icon: '🔗' },
    { title: 'Պատվավոր Ճամփորդ', desc: 'Սովորեցիր հնչել մեղմ և քաղաքավարի', cond: completedGames.includes('g5'), icon: '🛎️' },
    { title: 'Բազմակողմանի Լեզվաբան', desc: 'Լրացրեցիր 50+ վիկտորինայի միավորներ', cond: points >= 50, icon: '🎓' },
    { title: 'Condicional-ի Վարպետ', desc: 'Հավաքեցիր 100+ միավորներ', cond: points >= 100, icon: '🏆' }
  ];

  return (
    <div id="application-container" className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans antialiased">
      {/* Top Beautiful Navigation Header banner */}
      <header id="app-main-header" className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Language Combo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-base shadow-2xs">
                C
              </div>
              <div>
                <h1 id="brand-main-title" className="text-base font-semibold text-slate-900 tracking-tight flex items-center gap-1.5 leading-none">
                  Condicional <span className="text-slate-400 font-light text-xs">Իսպաներեն</span>
                </h1>
                <span id="brand-sub-title" className="text-[10px] text-slate-400 font-medium">Bilingual Interactive Classroom (Հայերեն - Español)</span>
              </div>
            </div>

            {/* Live UTC clock & score badges */}
            <div className="flex items-center gap-3 sm:gap-4 text-xs">
              <div className="hidden md:flex items-center gap-1.5 text-slate-400 font-mono bg-slate-50 border border-slate-200/60 p-1.5 px-3 rounded-lg">
                <Clock className="w-3.5 h-3.5 text-slate-450" />
                <span>{currentTime}</span>
              </div>
              <div className="flex items-center gap-1 bg-blue-50 border border-blue-150 hover:bg-blue-100 text-blue-850 font-bold p-1.5 px-3 rounded-lg transition-colors">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span className="font-mono">{points} <span className="font-normal font-sans text-[10px] text-blue-700 hidden sm:inline">XP</span></span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 uppercase">
                B1
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Welcome banner */}
      <section id="app-hero-welcome" className="bg-slate-900 text-white relative py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-300 via-slate-600 to-slate-950"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 font-mono uppercase bg-white/10 px-3 py-1 rounded-full animate-pulse">
              <Compass className="w-3 h-3 text-blue-400" /> 20-Բաժին Տեսագիրք + 6 Ինտերակտիվ Խաղեր
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Condicional-ը իսպաներենում՝ պարզ և մանրամասն
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
              Բացահայտե՛ք իսպաներենի պայմանական եղանակի (<strong>Simple</strong> և <strong>Perfecto</strong>) կազմության գաղտնիքները, տարբերությունները, անկանոն բայերը և վերադարձական ձևերը հայերենով գրված մանրամասն բացատրությունների և հետաքրքիր խաղերի միջոցով։
            </p>
          </div>

          {/* Core Daily status stats card */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/10 text-xs font-sans flex flex-col justify-between shrink-0 md:w-64 gap-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-slate-400 font-mono">Իմ Լսարանը</span>
              <span className="text-emerald-400 flex items-center gap-1 font-bold">
                <Flame className="w-3.5 h-3.5 fill-current text-orange-500 animate-bounce" /> {streakDays} Օրյա շարք
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-semibold text-slate-400 block text-[10px]">Հաշիվը</span>
                <span className="text-sm font-black font-mono text-blue-450">{points} XP</span>
              </div>
              <div className="bg-white/5 p-2 rounded-lg">
                <span className="text-semibold text-slate-400 block text-[10px]">Խաղեր</span>
                <span className="text-sm font-black font-mono text-emerald-450">{completedGames.length} / 6</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Tabs Selection list */}
      <section id="app-main-navigation-tabs" className="bg-white border-b border-slate-200 shadow-3xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'theory', label: '📖 Տեսություն և Կանոններ', active: activeMainTab === 'theory' },
              { id: 'games', label: '🎮 6 Խաղասրահ (Educational Games)', active: activeMainTab === 'games' },
              { id: 'progress', label: '🏆 Նվաճումներ և Լիգաներ', active: activeMainTab === 'progress' },
            ].map((tab) => (
              <button
                key={tab.id}
                id={`app-main-tab-${tab.id}`}
                onClick={() => changeTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm tracking-tight cursor-pointer shrink-0 transition-colors whitespace-nowrap ${
                  tab.active
                    ? 'border-blue-600 text-blue-600 font-semibold'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* App Component Container Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <AnimatePresence mode="wait">
          {activeMainTab === 'theory' && (
            <motion.div
              key="main-theory-frame"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <TheoryGuide />
            </motion.div>
          )}

          {activeMainTab === 'games' && (
            <motion.div
              key="main-games-frame"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <GamesSuite 
                onScoreGained={handleScoreGained} 
                onGameCompleted={handleGameCompleted} 
              />
            </motion.div>
          )}

          {activeMainTab === 'progress' && (
            <motion.div
              key="main-progress-frame"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 max-w-4xl mx-auto"
            >
              {/* Point Status Tracker Card */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-slate-50/50 rounded-xl border border-slate-100 flex flex-col justify-center items-center">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center text-xl font-bold mb-3">
                    🏆
                  </div>
                  <span className="text-xs text-slate-500 font-semibold">Հավաքած Միավորներ</span>
                  <span className="text-xl font-bold text-slate-900 font-mono mt-1">{points} XP</span>
                </div>

                <div className="text-center p-4 bg-slate-50/50 rounded-xl border border-slate-100 flex flex-col justify-center items-center">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center text-xl font-bold mb-3">
                    🎯
                  </div>
                  <span className="text-xs text-slate-500 font-semibold">Ավարտված Խաղեր</span>
                  <span className="text-xl font-bold text-slate-900 font-mono mt-1">{completedGames.length} / 6</span>
                </div>

                <div className="text-center p-4 bg-slate-50/50 rounded-xl border border-slate-100 flex flex-col justify-center items-center">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center text-xl font-bold mb-3">
                    🔥
                  </div>
                  <span className="text-xs text-slate-500 font-semibold">Օրյա Շարունակականություն</span>
                  <span className="text-xl font-bold text-slate-900 font-mono mt-1">{streakDays} Օր</span>
                </div>
              </div>

              {/* Achievements Badges Block */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-2xs">
                <div className="flex items-center gap-2 mb-6">
                  <Award className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-bold text-slate-900">Իմ Լեզվաբանական Նվաճումները</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {badgesList.map((badge, idx) => (
                    <div 
                      key={idx} 
                      className={`p-4 rounded-xl border flex items-start gap-4 transition-all ${
                        badge.cond 
                          ? 'bg-emerald-50/30 border-emerald-100 text-emerald-905' 
                          : 'bg-slate-50/30 border-slate-100 text-slate-400 opacity-60'
                      }`}
                    >
                      <div className="text-2xl p-2.5 bg-white border border-slate-200 shadow-3xs rounded-xl">{badge.icon}</div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                          {badge.title}
                          {badge.cond && <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1">{badge.desc}</p>
                        {!badge.cond && (
                          <span className="inline-block mt-2 text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded border border-slate-200">
                            Կողպված է
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bilingual elegant Footer */}
      <footer id="app-main-footer" className="bg-white border-t border-slate-205 py-6 text-center text-xs text-slate-450 font-medium">
        <p>🇪🇸 Created in compliance with official Royal Spanish Academy (RAE) grammar guidelines.</p>
        <p className="mt-1">Իսպաներենի պայմանական եղանակի դասեր և խաղեր 2026 թվականի թարմացված մեթոդաբանությամբ</p>
      </footer>
    </div>
  );
}
