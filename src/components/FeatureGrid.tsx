/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Globe, Target, Video, 
  MapPin, Play, RefreshCw, BarChart2, 
  Sliders, ArrowUpRight, Zap, Volume2, Plus
} from 'lucide-react';
import { ThemeMode, CampaignRegion, AdConcept } from '../types';

interface FeatureGridProps {
  theme: ThemeMode;
  layoutStyle: 'verdant-3col' | 'pinas-4col';
}

const mockAdConcepts: Record<string, AdConcept[]> = {
  ecommerce: [
    {
      topic: "Eco-Friendly Footwear AD",
      hook: "🚨 STOP SCROLLING: Why 87% of sneaker heads are switching to biodegradable knit!",
      visualDirection: "Fast-cut ultra-HD macro zoom on recycled material knitting structure, dissolving to active footsteps walking down a modern sunny high-street.",
      audioVoiceover: "Energetic and crisp: 'The shoes of the decade are finally here. Meet the AI-optimized knit, ready to outlast your daily run while caring for the planet.'",
      duration: "15 seconds"
    },
    {
      topic: "Luxury Watch Storytelling AD",
      hook: "⏱️ Time isn't money. Time is the legacy you leave behind.",
      visualDirection: "Elegant low-key cinematic lighting. Golden dust floating over sleek obsidian hands spinning clockwise. Smooth high-contrast transition.",
      audioVoiceover: "Warm, deep, baritone, highly premium: 'Handcrafted. AI-optimized. Designed for the global visionaries.'",
      duration: "30 seconds"
    }
  ],
  coffeeshop: [
    {
      topic: "Artisanal Brew Concept AD",
      hook: "☕ Morning coffee tastes exactly like a morning chore. Till you experience the gold roast.",
      visualDirection: "Extreme slow-motion drop of golden roasted espresso dripping into a clear crystal cup. Wispy white stem rising toward a sunny geometric backdrop.",
      audioVoiceover: "Cozy, organic, whisper-intimate: 'Fresh, local, and roasted to absolute science. Tap for your nearest AI PINAS local partner.'",
      duration: "12 seconds"
    }
  ],
  startup: [
    {
      topic: "AI Platform Software AD",
      hook: "💡 Your teams are wasting 14 hours every single week on manual formatting. Here is how to end it.",
      visualDirection: "Fast split-screen. Screaming chaotic charts on the left, instantly transforming to beautiful streamlined minimalist graphs gliding beautifully on the right.",
      audioVoiceover: "Professional, confident, sharp: 'Next-generation intelligence shouldn\'t be slow. Unlock automated growth mechanics in seconds.'",
      duration: "45 seconds"
    }
  ]
};

const globalRegions: CampaignRegion[] = [
  { name: 'Manila HQ', code: 'MNL', reach: '5.2M+', conversion: '6.8%', retention: '85%', growth: 48 },
  { name: 'Cebu District', code: 'CEB', reach: '2.8M+', conversion: '5.9%', retention: '78%', growth: 32 },
  { name: 'Davao Capital', code: 'DVO', reach: '2.4M+', conversion: '5.5%', retention: '81%', growth: 28 },
  { name: 'Iloilo Hub', code: 'ILO', reach: '1.9M+', conversion: '5.1%', retention: '83%', growth: 24 },
];

export default function FeatureGrid({ theme, layoutStyle }: FeatureGridProps) {
  const isDark = theme === 'midnight';

  // State Card 1: AI-Powered Creativity
  const [adCategory, setAdCategory] = React.useState<string>('ecommerce');
  const [activeConceptIndex, setActiveConceptIndex] = React.useState<number>(0);
  const [isGeneratingAd, setIsGeneratingAd] = React.useState<boolean>(false);

  // State Card 2: Global Brand Positioning
  const [selectedRegionIndex, setSelectedRegionIndex] = React.useState<number>(0);

  // State Card 3: Performance Slider
  const [ctrFactor, setCtrFactor] = React.useState<number>(1.2);

  // State Card 4: Timeline Sequence Hover
  const [activeTimelineSeq, setActiveTimelineSeq] = React.useState<number>(0);
  const [isTimelinePlaying, setIsTimelinePlaying] = React.useState<boolean>(false);
  const [timelineProgress, setTimelineProgress] = React.useState<number>(0);

  // Auto generation animation logic for Card 1
  const generateNewConcept = () => {
    setIsGeneratingAd(true);
    setTimeout(() => {
      const concepts = mockAdConcepts[adCategory];
      const nextIndex = (activeConceptIndex + 1) % concepts.length;
      setActiveConceptIndex(nextIndex);
      setIsGeneratingAd(false);
    }, 800);
  };

  // Timeline playback simulation script
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimelinePlaying) {
      interval = setInterval(() => {
        setTimelineProgress((prev) => {
          if (prev >= 100) {
            setIsTimelinePlaying(false);
            return 0;
          }
          const nextProgress = prev + 4;
          // Sync timeline hover highlight based on percentage
          const currentSeq = Math.floor((nextProgress / 100) * 4);
          if (currentSeq < 4) {
            setActiveTimelineSeq(currentSeq);
          }
          return nextProgress;
        });
      }, 150);
    }
    return () => clearInterval(interval);
  }, [isTimelinePlaying]);

  // Derived concept object
  const currentConcept = useMemo(() => {
    const arr = mockAdConcepts[adCategory];
    return arr[activeConceptIndex] || arr[0];
  }, [adCategory, activeConceptIndex]);

  // Derived selected region
  const selectedRegion = useMemo(() => {
    return globalRegions[selectedRegionIndex];
  }, [selectedRegionIndex]);

  // Features list structured to maintain both layout motifs elegantly
  const cardsData = [
    {
      id: 'feature-creativity',
      title: 'AI-Powered Speed',
      pill: 'Featured 1 🚀',
      icon: <Sparkles className="w-5 h-5 text-yellow-500" />,
      tagline: 'Create professional video ads in minutes, not days. Our AI automates scripting, editing, and optimization so you can launch campaigns faster than ever.',
      component: (
        <div className="flex flex-col h-full gap-3">
          {/* Controls */}
          <div className="flex items-center justify-between gap-1 border-b border-zinc-200/50 dark:border-white/10 pb-2">
            <div className="flex gap-1">
              {['ecommerce', 'coffeeshop', 'startup'].map((cat) => {
                let activeClass = 'bg-blue-600 text-white';
                if (cat === 'coffeeshop') activeClass = 'bg-yellow-400 text-zinc-950 font-black';
                if (cat === 'startup') activeClass = 'bg-red-650 text-white';
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      setAdCategory(cat);
                      setActiveConceptIndex(0);
                    }}
                    className={`text-[9px] uppercase font-bold py-1 px-2 transition-all rounded-none ${
                      adCategory === cat
                        ? `${activeClass} shadow-md`
                        : isDark
                        ? 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-zinc-200'
                        : 'bg-zinc-100 border border-zinc-200 text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {cat === 'coffeeshop' ? 'Café (Yellow)' : cat === 'startup' ? 'SaaS (Red)' : 'E-Comm (Blue)'}
                  </button>
                );
              })}
            </div>

            <button
              onClick={generateNewConcept}
              disabled={isGeneratingAd}
              className={`p-1.5 rounded-none border flex items-center gap-1 text-[9px] uppercase tracking-wider font-bold ${
                isDark 
                  ? 'border-zinc-800 bg-zinc-950 hover:bg-zinc-900 text-zinc-300' 
                  : 'border-zinc-200 bg-white hover:bg-zinc-100 text-zinc-700'
              }`}
            >
              <RefreshCw className={`w-3 h-3 text-yellow-500 ${isGeneratingAd ? 'animate-spin' : ''}`} />
              <span>Rewrite Concept</span>
            </button>
          </div>

          {/* Interactive Output Board */}
          <div className={`p-4 rounded-xl border flex-1 flex flex-col justify-between transition-all ${
            isDark ? 'bg-slate-950/80 border-white/5' : 'bg-slate-50 border-slate-200'
          }`}>
            <AnimatePresence mode="wait">
              {isGeneratingAd ? (
                <motion.div
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-6 flex-1 gap-2"
                >
                  <div className="flex space-x-1.5">
                    <span className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-bounce delay-75" />
                    <span className="w-2.5 h-2.5 bg-yellow-500 rounded-full animate-bounce delay-150" />
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-bounce delay-220" />
                  </div>
                  <span className={`text-[11px] font-bold ${isDark ? 'text-slate-550' : 'text-slate-400'}`}>
                    AI Pinas Engine Analyzing Audience Hooks...
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="content"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="flex flex-col flex-1 gap-2.5 text-left"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-blue-500 tracking-wider uppercase">
                      {currentConcept.topic}
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      isDark ? 'bg-white/10 text-slate-300' : 'bg-slate-200 text-slate-700'
                    }`}>
                      {currentConcept.duration} Duration
                    </span>
                  </div>

                  <div>
                    <h5 className={`text-[10px] font-bold uppercase tracking-wider mb-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      Scroll-Stopping Hook (0s - 3s)
                    </h5>
                    <p className={`text-xs font-semibold leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                      {currentConcept.hook}
                    </p>
                  </div>

                  <div>
                    <h5 className={`text-[10px] font-bold uppercase tracking-wider mb-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                      Video Visual Direction
                    </h5>
                    <p className={`text-[11px] leading-relaxed line-clamp-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {currentConcept.visualDirection}
                    </p>
                  </div>

                  <div className={`mt-1 pt-2 border-t flex items-start gap-1.5 ${isDark ? 'border-white/5' : 'border-slate-200'}`}>
                    <Volume2 className="w-3.5 h-3.5 text-yellow-500 shrink-0 mt-0.5" />
                    <p className={`text-[11px] italic leading-normal line-clamp-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {currentConcept.audioVoiceover}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )
    },
    {
      id: 'feature-positioning',
      title: 'Built for the Philippine Market',
      pill: 'Featured 2 🎯',
      icon: <Globe className="w-5 h-5 text-blue-500" />,
      tagline: 'We understand Filipino audiences. Our system adapts language, culture, and trends to ensure your ads connect locally and convert better.',
      component: (
        <div className="flex flex-col h-full gap-3">
          {/* Regional Toggles */}
          <div className="grid grid-cols-4 gap-1 p-0.5 bg-zinc-100 dark:bg-zinc-900 rounded-none border border-zinc-200 dark:border-zinc-800">
            {globalRegions.map((reg, idx) => {
              let activeClass = 'bg-blue-600 text-white';
              if (idx === 1) activeClass = 'bg-red-500 text-white';
              if (idx === 2) activeClass = 'bg-yellow-400 text-zinc-950 font-black';
              return (
                <button
                  key={reg.code}
                  onClick={() => setSelectedRegionIndex(idx)}
                  className={`text-[9px] font-semibold tracking-wider uppercase py-1 rounded-none transition-all ${
                    selectedRegionIndex === idx
                      ? `${activeClass} shadow-sm`
                      : isDark
                      ? 'text-zinc-400 hover:text-zinc-200'
                      : 'text-zinc-650 hover:text-zinc-950'
                  }`}
                >
                  {reg.code}
                </button>
              );
            })}
          </div>

          {/* Interactive World Connection Map mockup */}
          <div className={`relative h-28 rounded-none border overflow-hidden flex items-center justify-center p-2 ${
            isDark ? 'bg-zinc-950/80 border-zinc-800' : 'bg-white border-zinc-200'
          }`}>
            {/* World Grid Silhouette Lines */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.12] dark:opacity-[0.08]" xmlns="http://www.w3.org/2000/svg">
              <path d="M 0 20 L 300 20 M 0 50 L 300 50 M 0 80 L 300 80 M 50 0 L 50 120 M 150 0 L 150 120 M 250 0 L 250 120" stroke={isDark ? "white" : "black"} strokeWidth="1.5" strokeDasharray="3 3"/>
              {/* Spline routes joining nodes */}
              <path d="M 40 40 Q 150 -10 260 70 M 260 55 Q 160 110 40 40" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
            </svg>

            {/* Hub node details mapped */}
            <div className="relative w-full h-full flex items-center justify-between">
              <div className="flex flex-col text-left">
                <span className={`text-[9px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Region Target</span>
                <span className={`text-xs font-extrabold ${isDark ? 'text-white' : 'text-slate-900'}`}>{selectedRegion.name}</span>
                <span className="text-[10px] text-green-500 font-semibold mt-0.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                  Localizing active broadcast waves
                </span>
              </div>
              
              <div className="text-right flex flex-col justify-center">
                <div className="text-xl font-extrabold text-blue-500">
                  {selectedRegion.reach}
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Audience Reach</span>
              </div>
            </div>
          </div>

          {/* Metric parameters statistics */}
          <div className="grid grid-cols-2 gap-2 mt-auto">
            <div className={`p-2 rounded-lg border text-left ${isDark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-205'}`}>
              <div className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Conversion Rate</div>
              <div className="text-sm font-extrabold text-slate-800 dark:text-white mt-0.5">{selectedRegion.conversion}</div>
            </div>
            <div className={`p-2 rounded-lg border text-left ${isDark ? 'bg-slate-900/40 border-white/5' : 'bg-white border-slate-205'}`}>
              <div className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Brand Retention</div>
              <div className="text-sm font-extrabold text-yellow-500 mt-0.5">{selectedRegion.retention}</div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'feature-performance',
      title: 'Performance-Driven Results',
      pill: 'Featured 3 📈',
      icon: <Target className="w-5 h-5 text-red-500" />,
      tagline: 'Every video is optimized for engagement and ROI. We use smart targeting and data insights to maximize reach, clicks, and conversions.',
      component: (
        <div className="flex flex-col h-full gap-3">
          {/* Performance sliders */}
          <div className="flex items-center justify-between gap-1">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Budget Optimality Factor: <span className="text-yellow-500 font-extrabold">{ctrFactor.toFixed(1)}x</span>
            </span>
            <input
              type="range"
              min="0.8"
              max="2.2"
              step="0.1"
              value={ctrFactor}
              onChange={(e) => setCtrFactor(parseFloat(e.target.value))}
              className="w-24 accent-yellow-500 h-1 cursor-pointer bg-slate-300 dark:bg-slate-850 rounded-lg appearance-none"
            />
          </div>

          {/* Interactive Chart Visual of CTR Uplift */}
          <div className={`relative h-28 rounded-xl border flex flex-col justify-end p-2.5 overflow-hidden ${
            isDark ? 'bg-slate-950/80 border-white/5' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="absolute top-2 left-3 flex items-center justify-between right-3">
              <span className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>CTR Uplift Curve</span>
              <span className="text-[10px] font-extrabold text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-full flex items-center gap-1">
                ⚡ +{(ctrFactor * 32).toFixed(0)}% Lift
              </span>
            </div>

            {/* Custom SVG line Chart */}
            <svg className="w-full h-16 overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25"/>
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {/* Filled area */}
              <path
                d={`M 0 40 
                    Q 25 ${40 - (ctrFactor * 13)} 50 ${40 - (ctrFactor * 18)} 
                    T 100 ${40 - (ctrFactor * 32)} L 100 40 Z`}
                fill="url(#chartGlow)"
              />
              {/* Bold stroked curve line */}
              <path
                d={`M 0 40 
                    Q 25 ${40 - (ctrFactor * 13)} 50 ${40 - (ctrFactor * 18)} 
                    T 100 ${40 - (ctrFactor * 32)}`}
                fill="none"
                stroke="#ef4444"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Active hot dot node pulsing and floating */}
              <circle
                cx="100"
                cy={40 - (ctrFactor * 32)}
                r="3.5"
                fill="#f1a400"
                className="animate-pulse"
              />
            </svg>

            {/* X Axis legends */}
            <div className="flex items-center justify-between text-[8px] font-mono font-bold tracking-wider text-slate-550 dark:text-slate-500 mt-1.5 pt-1 border-t border-slate-200 dark:border-white/5">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Optimized Live Period</span>
            </div>
          </div>

          <p className={`text-[10px] font-sans leading-normal ${isDark ? 'text-slate-500' : 'text-slate-500'}`}>
            *Our proprietary neural modeling engine dynamically aligns video pacing with user click profiles.
          </p>
        </div>
      )
    },
    {
      id: 'feature-storytelling',
      title: 'Premium Storytelling',
      pill: 'Visual Luxury ✨',
      icon: <Video className="w-5 h-5 text-yellow-500" />,
      tagline: 'High-impact ads designed to convert and position products correctly.',
      component: (
        <div className="flex flex-col h-full gap-3">
          {/* Timeline play and controls */}
          <div className="flex items-center justify-between gap-1">
            <span className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-550'}`}>
              Interactive Video Sequencer
            </span>
            <button
              onClick={() => {
                if (isTimelinePlaying) {
                  setIsTimelinePlaying(false);
                } else {
                  setTimelineProgress(0);
                  setIsTimelinePlaying(true);
                }
              }}
              className="text-[10px] font-extrabold flex items-center gap-1 px-2.5 py-1 rounded bg-yellow-500 hover:bg-yellow-600 text-slate-950 transition-colors"
            >
              <Play className="w-3 h-3 fill-current" />
              <span>{isTimelinePlaying ? 'Playing..' : 'Preview Render'}</span>
            </button>
          </div>

          {/* Sequencer Grid */}
          <div className="flex flex-col gap-1.5 flex-1 justify-center">
            {/* Dynamic visual slider indicator */}
            <div className="h-1 w-full bg-slate-200 dark:bg-slate-900 rounded-full overflow-hidden relative">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 via-yellow-500 to-red-500 rounded-full transition-all duration-150"
                style={{ width: `${timelineProgress}%` }}
              />
            </div>

            <div className="grid grid-cols-4 gap-1">
              {[
                { name: 'Hook', time: '0s-3s', key: 0, gradient: 'from-blue-600/30' },
                { name: 'Problem', time: '3s-7s', key: 1, gradient: 'from-slate-600/30' },
                { name: 'AI Demo', time: '7s-12s', key: 2, gradient: 'from-yellow-600/30' },
                { name: 'Offer', time: '12s-15s', key: 3, gradient: 'from-red-650/30' },
              ].map((seq) => (
                <div
                  key={seq.key}
                  onMouseEnter={() => {
                    if (!isTimelinePlaying) {
                      setActiveTimelineSeq(seq.key);
                    }
                  }}
                  className={`p-1.5 border rounded-lg cursor-pointer transform transition-all text-center flex flex-col justify-center ${
                    activeTimelineSeq === seq.key
                      ? 'border-yellow-500 bg-slate-100 dark:bg-slate-900 shadow-md scale-102 font-bold'
                      : isDark
                      ? 'border-white/5 bg-slate-950 hover:bg-slate-900'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className={`text-[10px] block font-extrabold truncate ${
                    activeTimelineSeq === seq.key ? 'text-yellow-500' : 'text-slate-700 dark:text-slate-300'
                  }`}>
                    {seq.name}
                  </span>
                  <span className={`text-[8px] font-mono mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    {seq.time}
                  </span>
                </div>
              ))}
            </div>

            {/* Simulated Live preview of sequence message */}
            <div className={`p-2 rounded-lg text-left text-[10px] leading-relaxed italic ${
              isDark ? 'bg-slate-950/40 text-slate-400 border border-white/5' : 'bg-slate-100 text-slate-600 border border-slate-200'
            }`}>
              {activeTimelineSeq === 0 && "🗣️ Hook: Fast cut zoom on eye-catching visual instantly grabbing focus."}
              {activeTimelineSeq === 1 && "🗣️ Problem: Shows pain of high marketing spend yielding static low CTR."}
              {activeTimelineSeq === 2 && "🗣️ Demo: Animated screen mock showing AI Pinas creating real-time clips."}
              {activeTimelineSeq === 3 && "🗣️ Offer: Call to action with dynamic pricing promotion."}
            </div>
          </div>
        </div>
      )
    }
  ];

  // Dynamically partition and display columns based on user toggle choice
  const displayedCards = layoutStyle === 'verdant-3col' ? cardsData.slice(0, 3) : cardsData;
  const columnsCountClass = layoutStyle === 'verdant-3col' ? 'md:grid-cols-3' : 'md:grid-cols-4';

  return (
    <section id="features-section" className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-zinc-900/10 dark:border-white/10 select-none">
      
      {/* Brutalist Section Header Info */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16 items-start">
        <div className="md:col-span-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-zinc-400 dark:text-zinc-550 block mb-2">
            01 // WHY CHOOSE US
          </span>
          <h3 className={`font-sans text-3xl md:text-4xl font-black tracking-tight uppercase leading-none ${isDark ? 'text-white' : 'text-zinc-950'}`}>
            Why Choose<br />AI Pinas Creatives
          </h3>
        </div>
        <div className="md:col-span-8 md:pt-6">
          <p className={`font-sans text-sm sm:text-base leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Turn ideas into high-converting video ads using next-generation speed, Philippine cultural depth, and mathematical optimization loops.
          </p>
        </div>
      </div>

      <div className={`grid grid-cols-1 ${columnsCountClass} gap-6 md:gap-8`}>
        {displayedCards.map((card, idx) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`flex flex-col rounded-none border p-6 transition-all duration-300 relative overflow-hidden h-[340px] group ${
              isDark
                ? 'border-zinc-800 bg-zinc-900/40 text-white hover:border-zinc-700'
                : 'border-zinc-900/15 bg-white text-zinc-900 hover:border-zinc-900'
            }`}
          >
            {/* Elegant upper index number indicator - Studio Zero Style */}
            <div className="absolute top-4 right-6 text-[26px] opacity-15 font-black font-mono select-none">
              0{idx + 1}
            </div>

            {/* Header metadata layout */}
            <div className="flex items-start justify-between mb-4 pr-10">
              <div className="flex items-center gap-2.5">
                <div>
                  <h4 className="font-sans text-xs uppercase tracking-widest font-black">
                    {card.title}
                  </h4>
                  <p className={`text-[9px] uppercase tracking-wider mt-0.5 font-mono ${isDark ? 'text-zinc-500' : 'text-zinc-450'}`}>
                    {card.pill}
                  </p>
                </div>
              </div>
            </div>

            {/* Central component container */}
            <div className="flex-1 relative mb-2">
              {card.component}
            </div>

          </motion.div>
        ))}
      </div>
    </section>
  );
}
