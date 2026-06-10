/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Heart, RotateCw, Volume2, Share2, Video, BarChart2, Star } from 'lucide-react';
import { ThemeMode } from '../types';

interface VideoShowcaseProps {
  theme: ThemeMode;
}

export default function VideoShowcase({ theme }: VideoShowcaseProps) {
  const [activeCategory, setActiveCategory] = React.useState<string>('all');
  const [playingVideoId, setPlayingVideoId] = React.useState<string | null>(null);
  
  const isDark = theme === 'midnight';

  const showcaseVideos = [
    {
      id: 'vid-1',
      brand: 'Manila Roast Coffee',
      tagline: 'Grown in Benguet. Roasted in Manila. AI Optimized.',
      ctr: '4.8%',
      lift: '+65% CTR Lift',
      category: 'food',
      color: 'border-yellow-400',
      textColor: 'text-yellow-400',
      views: '124K views',
      duration: '15s',
      bgGraphic: 'from-amber-600/30 to-zinc-950',
      quote: "🚨 Bakit nga ba nagkakagulong lahat sa Kapeng Tagalog na ito?"
    },
    {
      id: 'vid-2',
      brand: 'Boracay Sunsets Clothing',
      tagline: 'Island culture in high-definition native format.',
      ctr: '5.2%',
      lift: '+78% CTR Lift',
      category: 'fashion',
      color: 'border-blue-600',
      textColor: 'text-blue-500',
      views: '88K views',
      duration: '12s',
      bgGraphic: 'from-blue-600/30 to-zinc-950',
      quote: "🌊 Your dream beach outfit doesn't rely on massive price titles anymore."
    },
    {
      id: 'vid-3',
      brand: 'Sari-Sari Digital SaaS',
      tagline: 'Sari-Sari inventory tracking made extremely fast.',
      ctr: '6.1%',
      lift: '+91% CTR Lift',
      category: 'tech',
      color: 'border-red-500',
      textColor: 'text-red-500',
      views: '210K views',
      duration: '30s',
      bgGraphic: 'from-red-600/30 to-zinc-950',
      quote: "📈 14 hours manual inventory, transformed into 2-seconds with AI codes."
    }
  ];

  const categories = [
    { key: 'all', label: 'All Sectors' },
    { key: 'food', label: 'F&B (Kapihan)' },
    { key: 'fashion', label: 'E-Comm & Lifestyle' },
    { key: 'tech', label: 'Local Tech SaaS' }
  ];

  const filteredVideos = activeCategory === 'all' 
    ? showcaseVideos 
    : showcaseVideos.filter(v => v.category === activeCategory);

  return (
    <section id="video-showcase-section" className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20 border-t border-zinc-900/10 dark:border-white/10 select-none">
      
      {/* Editorial Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12 items-start">
        <div className="md:col-span-5">
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-blue-500 block mb-2">
            03 // VIDEO SHOWCASE
          </span>
          <h3 className={`font-sans text-3xl md:text-4xl font-black tracking-tight uppercase leading-none ${isDark ? 'text-white' : 'text-zinc-950'}`}>
            PROVEN RESULTS FOR FILIPINO BRANDS
          </h3>
        </div>
        <div className="md:col-span-7 md:pt-6">
          <p className={`font-sans text-sm sm:text-base leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-650'}`}>
            Explore real interactive examples of high-definition vertical video campaigns designed to capture Filipino hearts, driving high conversion loops on standard mobile feeds.
          </p>
        </div>
      </div>

      {/* Categories Toolbar filter */}
      <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-zinc-200/50 dark:border-white/10">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => {
              setActiveCategory(cat.key);
              setPlayingVideoId(null);
            }}
            className={`text-[10px] uppercase font-black px-4 py-2 transition-all rounded-none border ${
              activeCategory === cat.key
                ? 'bg-blue-600 text-white border-blue-600'
                : isDark
                ? 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-white'
                : 'bg-zinc-100 border-zinc-200 text-zinc-650 hover:text-zinc-950'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Videos Grid list */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredVideos.map((vid) => {
            const isPlaying = playingVideoId === vid.id;

            return (
              <motion.div
                layout
                key={vid.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className={`flex flex-col border p-5 relative overflow-hidden transition-all duration-300 ${
                  isDark
                    ? 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700'
                    : 'border-zinc-900/15 bg-white text-zinc-900 hover:border-zinc-900'
                }`}
              >
                {/* Simulated vertical aspect mobile player widget frame */}
                <div className={`h-[280px] w-full rounded-none relative overflow-hidden flex flex-col justify-end p-4 border mb-4 bg-gradient-to-b ${vid.bgGraphic} ${vid.color}`}>
                  
                  {/* Subtle video scanline grid overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-10" />

                  {/* Top indicators */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                    <span className="text-[8px] font-mono font-bold tracking-widest bg-zinc-950/80 px-2 py-1 text-white border border-white/10 uppercase">
                      FILIPINO TARGET // ACTIVE
                    </span>
                    <span className="text-[8px] font-mono font-black text-yellow-400">
                      {vid.duration}
                    </span>
                  </div>

                  {/* Playing Pulse Animation Element */}
                  {isPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                      <div className="w-16 h-16 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin" />
                      <span className="absolute text-[8px] font-mono tracking-[0.2em] uppercase text-blue-400 mt-[100px] font-bold">
                        SIMULATED STREAMING
                      </span>
                    </div>
                  )}

                  {/* Custom static showcase display for video hook */}
                  <div className="text-left relative z-20">
                    <span className={`text-[10px] font-black uppercase tracking-wider ${vid.textColor}`}>
                      {vid.brand}
                    </span>
                    <h4 className="text-sm font-sans tracking-tight font-extrabold text-white mt-1 uppercase">
                      {isPlaying ? (
                        <span className="text-emerald-400 italic">"Playing: {vid.quote}"</span>
                      ) : (
                        vid.tagline
                      )}
                    </h4>

                    {/* Social Feed Indicators mimicking active Reels */}
                    <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/10 text-white/60 text-[9px] font-mono">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" /> {vid.views}
                      </span>
                      <span>•</span>
                      <span>Taglish AI Script</span>
                    </div>
                  </div>
                </div>

                {/* Performance Analytics Widget panel */}
                <div className="flex-1 flex flex-col justify-between">
                  <div className="text-left">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[10px] uppercase font-mono text-zinc-400 font-extrabold tracking-widest">Aesthetic Metrics</span>
                      <span className={`text-[9px] font-mono font-black uppercase px-2 py-0.5 bg-emerald-500/10 text-emerald-500`}>
                        {vid.lift}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 border-t border-zinc-200/50 dark:border-white/5 pt-3">
                      <div className="p-2 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/40 text-left">
                        <div className="text-[8px] uppercase tracking-wider text-zinc-400 font-mono">Avg Click Rate</div>
                        <div className="text-sm font-extrabold mt-0.5">{vid.ctr}</div>
                      </div>
                      <div className="p-2 border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/40 text-left">
                        <div className="text-[8px] uppercase tracking-wider text-zinc-400 font-mono">Engagement Score</div>
                        <div className="text-sm font-extrabold text-blue-500 mt-0.5">EXCELLENT</div>
                      </div>
                    </div>
                  </div>

                  {/* Play Action Trigger button */}
                  <button
                    onClick={() => setPlayingVideoId(isPlaying ? null : vid.id)}
                    className={`mt-4 py-3 rounded-none border text-[10px] uppercase tracking-[0.15em] font-extrabold flex items-center justify-center gap-2 transition-all ${
                      isPlaying
                        ? 'bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-zinc-950'
                        : 'bg-yellow-400 hover:bg-yellow-500 text-zinc-950 border-yellow-400'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5 fill-current" /> Stop Simulation
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" /> Watch Demo Ad
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

    </section>
  );
}
