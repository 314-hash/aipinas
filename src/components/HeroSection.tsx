/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Sparkles, CheckCircle2, Sliders, Edit3, ArrowRight } from 'lucide-react';
import { ThemeMode } from '../types';

interface HeroSectionProps {
  theme: ThemeMode;
  headlineText: string;
  setHeadlineText: (text: string) => void;
  accentWord: string;
  setAccentWord: (word: string) => void;
  subHeadlineText: string;
  setSubHeadlineText: (text: string) => void;
}

export default function HeroSection({
  theme,
  headlineText,
  setHeadlineText,
  accentWord,
  setAccentWord,
  subHeadlineText,
  setSubHeadlineText,
}: HeroSectionProps) {
  const [isEditing, setIsEditing] = React.useState(false);
  const isDark = theme === 'midnight';

  // State & handlers for Drag and Drop / manual file selection
  const [heroImage, setHeroImage] = React.useState<string | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setHeroImage(url);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setHeroImage(url);
    }
  };

  // Preset copywriting lines matching both image reference templates perfectly
  const presets = [
    {
      id: 'template-pinas',
      badge: '🇵🇭 AI PINAS | Next-Generation AI Video Ads for the Philippines ⚡',
      head: 'Turn Ideas Into',
      accent: 'High-Converting',
      tail: 'Video Ads',
      sub: 'AI-powered video advertising built for Filipino businesses — faster, smarter, and more effective.',
    },
    {
      id: 'template-hybrid',
      badge: '● NEW | AI PINAS Video Engine 2.1 is now active ⚡',
      head: 'Video Ads that',
      accent: 'grow',
      tail: 'with your brand.',
      sub: 'The all-in-one platform for local teams that want high speed, and explosive visual conversions.',
    }
  ];

  const applyPreset = (preset: typeof presets[0]) => {
    setHeadlineText(`${preset.head} ___ ${preset.tail}`);
    setAccentWord(preset.accent);
    setSubHeadlineText(preset.sub);
    setIsEditing(false);
  };

  // Split headline text back to head and tail for presentation
  const parts = headlineText.split('___');
  const headText = parts[0] || 'Intelligence that ';
  const tailText = parts[1] || ' with you.';

  return (
    <div id="hero-display" className="relative pt-[160px] pb-24 px-6 md:px-12 overflow-hidden flex flex-col items-center select-none">
      
      {/* Structural Vertical Label - Studio Zero architecture */}
      <div className="absolute left-6 top-[45%] -translate-y-1/2 [writing-mode:vertical-rl] rotate-180 hidden xl:block">
        <span className="text-[10px] uppercase tracking-[0.5em] text-zinc-400 dark:text-zinc-500 font-mono">
          EDITION // 2026.VOL.02 // PINAS
        </span>
      </div>
      <div className="absolute right-6 top-[45%] -translate-y-1/2 [writing-mode:vertical-rl] hidden xl:block">
        <span className="text-[10px] uppercase tracking-[0.5em] text-blue-500/80 font-mono">
          CREATIVE CODE & STUDIO
        </span>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-5xl text-left flex flex-col items-start">
        
        {/* Stark Announcement Badge */}
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onClick={() => setIsEditing(!isEditing)}
          className="mb-8 py-2 px-4 border border-zinc-950 dark:border-white text-[10px] uppercase tracking-[0.2em] font-extrabold flex items-center gap-2.5 cursor-pointer bg-zinc-900 text-white hover:bg-zinc-850 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-100 transition-colors"
          title="Click to switch reference presets"
        >
          <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-ping" />
          <span>
            {presets.find(p => p.accent.toLowerCase() === accentWord.toLowerCase())?.badge || presets[0].badge}
          </span>
          <ArrowRight className="h-3 w-3 shrink-0" />
        </motion.div>

        {/* Live Presets Customization Bar */}
        <AnimatePresence>
          {isEditing && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`mb-8 p-6 rounded-none border text-left w-full transition-all ${
                isDark ? 'bg-zinc-900 border-zinc-700' : 'bg-white border-zinc-900 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between mb-4 border-b pb-2 border-zinc-200 dark:border-zinc-800">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-zinc-900 dark:text-white" />
                  LAYOUT PRESETS
                </span>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="text-[10px] uppercase tracking-widest font-bold text-red-500 hover:underline"
                >
                  Close
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {presets.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => applyPreset(preset)}
                    className={`p-3 rounded-none border text-left transition-all ${
                      accentWord === preset.accent
                        ? 'border-zinc-900 dark:border-white bg-zinc-50 dark:bg-zinc-800/50'
                        : isDark
                        ? 'border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900'
                        : 'border-zinc-200 bg-white hover:bg-zinc-50'
                    }`}
                  >
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-zinc-900 dark:text-white">
                      {preset.accent} Style
                    </div>
                    <p className="text-[10px] text-zinc-550 mt-1 line-clamp-2">
                      "{preset.head} {preset.accent} {preset.tail}"
                    </p>
                  </button>
                ))}
              </div>

              {/* Advanced Custom inputs */}
              <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row gap-3">
                <div className="flex-1">
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Headline Text Structure (use "___" for accent split):</label>
                  <input
                    type="text"
                    value={headlineText}
                    onChange={(e) => setHeadlineText(e.target.value)}
                    className="w-full text-xs p-2 rounded-none border bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-white"
                  />
                </div>
                <div className="w-full md:w-[150px]">
                  <label className="block text-[9px] font-bold text-zinc-400 uppercase tracking-wider mb-1">Accent Word:</label>
                  <input
                    type="text"
                    value={accentWord}
                    onChange={(e) => setAccentWord(e.target.value)}
                    className="w-full text-xs p-2 rounded-none border bg-white dark:bg-zinc-950 border-zinc-300 dark:border-zinc-800 text-zinc-800 dark:text-white font-serif italic"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Hero Image Slot as requested (supports Drag & Drop and manual selection) */}
        <div className="w-full mb-10">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`w-full h-[240px] md:h-[320px] border-2 border-dashed relative overflow-hidden transition-all duration-300 cursor-pointer flex flex-col items-center justify-center select-none group ${
              isDragging 
                ? 'border-yellow-400 bg-yellow-400/5' 
                : isDark 
                ? 'border-zinc-800 bg-zinc-900/20 hover:border-zinc-700' 
                : 'border-zinc-300 bg-zinc-50 hover:border-zinc-400'
            }`}
          >
            {heroImage ? (
              <>
                <img 
                  src={heroImage} 
                  alt="AI Pinas Hero Custom Ad Preset" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <span className="text-[10px] font-mono tracking-widest bg-zinc-950 text-white font-extrabold p-2 border border-white/25 uppercase">
                    DRAG & DROP OR CLICK TO REPLACE IMAGE
                  </span>
                </div>
              </>
            ) : (
              <div className="text-center p-6 flex flex-col items-center max-w-md">
                <div className="w-12 h-12 rounded-none border border-zinc-900/15 dark:border-white/10 flex items-center justify-center bg-zinc-100 dark:bg-zinc-950 mb-3 group-hover:scale-105 transition-transform duration-250">
                  <span className="text-xs font-mono font-black text-blue-600 dark:text-yellow-400">IMG</span>
                </div>
                <h4 className={`text-xs uppercase tracking-widest font-black ${isDark ? 'text-zinc-200' : 'text-zinc-900'}`}>
                  Place your main product image here
                </h4>
                <p className={`text-[10px] leading-relaxed mt-1 ${isDark ? 'text-zinc-550' : 'text-zinc-450'}`}>
                  Drag & Drop any creative banner, screenshot, or graphic — or click anywhere to select from your device.
                </p>
                <div className="mt-4 flex gap-1 text-[8px] font-mono text-zinc-400 font-extrabold uppercase">
                  <span>PNG</span><span>•</span><span>JPG</span><span>•</span><span>WEBP</span><span>•</span><span>AUTO SCALE</span>
                </div>
              </div>
            )}

            {/* Simulated frame coordinates */}
            <div className="absolute top-2 left-3 text-[8px] font-mono opacity-40">
              [ FRAME_PLACEMENT_01 ]
            </div>
            <div className="absolute bottom-2 right-3 text-[8px] font-mono text-blue-500 font-bold">
              AI PINAS STUDIO ENGINE
            </div>
          </div>
        </div>

        {/* Studio Zero Display Headline - reduced size down to 52px as requested */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`font-sans text-[32px] sm:text-[42px] md:text-[52px] lg:text-[52px] font-black leading-[1.05] tracking-tight uppercase mb-8 ${
            isDark ? 'text-white' : 'text-zinc-950'
          }`}
        >
          {headText}
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-yellow-500 to-red-500 font-serif italic font-light tracking-wide mx-2 select-none">
            {accentWord}
            <span className="absolute bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-yellow-550 to-red-550" />
          </span>
          <br />
          {tailText}
        </motion.h1>

        {/* Brutalist Divider and Aligned Metadata */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end w-full mt-2 md:mt-6">
          
          {/* Slogan Description */}
          <div className="md:col-span-4">
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-sm sm:text-base leading-relaxed ${
                isDark ? 'text-zinc-400' : 'text-zinc-650'
              }`}
            >
              {subHeadlineText}
            </motion.p>
          </div>

          {/* Separation indicator line and Meta indicators */}
          <div className="md:col-span-8 flex flex-col justify-end w-full">
            <div className="h-[1px] w-full bg-zinc-900/10 dark:bg-white/10 mb-6" />
            <div className="flex flex-wrap justify-between items-end gap-x-8 gap-y-6">
              
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-[0.2em] text-zinc-450 dark:text-zinc-500 mb-0.5 font-bold font-mono">Target Wave</span>
                <span className="text-xs font-semibold dark:text-zinc-200">Global Markets (Asia-Pacific)</span>
              </div>

              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-[0.2em] text-zinc-450 dark:text-zinc-500 mb-0.5 font-bold font-mono">Curated by</span>
                <span className="text-xs font-semibold dark:text-zinc-200">AI Pinas Network</span>
              </div>

              {/* CTAs wrapped inside sharp brutalist controls */}
              <div className="flex gap-2">
                <button className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-[10px] uppercase tracking-[0.2em] font-extrabold transition-colors">
                  Get Started
                </button>
                <button 
                  onClick={() => {
                    const videoSection = document.getElementById('video-showcase-section');
                    if (videoSection) videoSection.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-3.5 border border-zinc-900 dark:border-white/20 bg-yellow-400 text-zinc-950 hover:bg-yellow-500 text-[10px] uppercase tracking-[0.2em] font-extrabold transition-all"
                >
                  Watch Demo
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* Minimal text-based Trust Indicators */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-12 pt-6 border-t border-zinc-900/5 dark:border-white/5 w-full">
          {[
            'No credit card required',
            '7-day free trial on active launch',
            'Cancel anytime on one-click'
          ].map((trust) => (
            <div key={trust} className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] font-bold text-zinc-450 dark:text-zinc-400">
              <span className="w-1.5 h-1.5 bg-blue-600 dark:bg-yellow-500" />
              <span>{trust}</span>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
}
