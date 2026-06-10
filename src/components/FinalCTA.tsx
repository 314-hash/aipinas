/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Zap, Play } from 'lucide-react';
import { ThemeMode } from '../types';

interface FinalCTAProps {
  theme: ThemeMode;
}

export default function FinalCTA({ theme }: FinalCTAProps) {
  const isDark = theme === 'midnight';

  return (
    <section id="final-cta-section" className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 select-none">
      <div className={`border p-10 md:p-14 relative overflow-hidden transition-all duration-300 text-center ${
        isDark 
          ? 'border-yellow-400 bg-zinc-900/50 shadow-[8px_8px_0px_#2563EB]' 
          : 'border-zinc-950 bg-white shadow-[8px_8px_0px_#2563EB]'
      }`}>
        
        {/* Subtle decorative background stripes */}
        <div className="absolute inset-0 bg-grid-lines opacity-10 pointer-events-none" />

        <span className="text-[10px] font-mono uppercase tracking-[0.3em] bg-red-600 text-white px-3 py-1 mb-6 inline-block font-black">
          ACTIVATE PERFORMANCE // NOW
        </span>

        <h2 className={`font-sans text-[36px] sm:text-[54px] md:text-[68px] font-black tracking-tighter uppercase leading-[0.95] mb-6 ${
          isDark ? 'text-white' : 'text-zinc-950'
        }`}>
          Turn Your Ideas<br />Into Results
        </h2>

        <p className={`text-sm sm:text-base max-w-xl mx-auto leading-relaxed mb-10 ${
          isDark ? 'text-zinc-400' : 'text-zinc-650'
        }`}>
          Start creating high-performing video ads today with AI Pinas Creatives. Reach more local consumers and convert traffic at scale.
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold uppercase tracking-[0.2em] text-xs px-10 py-5 rounded-none transition-colors shrink-0 shadow-lg shadow-blue-500/10 flex items-center gap-2">
            Get Started Now <ArrowRight className="w-4 h-4" />
          </button>
          
          <button 
            onClick={() => {
              const videoSection = document.getElementById('video-showcase-section');
              if (videoSection) videoSection.scrollIntoView({ behavior: 'smooth' });
            }}
            className={`border font-extrabold uppercase tracking-[0.2em] text-xs px-8 py-5 rounded-none transition-all flex items-center gap-2 ${
              isDark 
                ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-600' 
                : 'border-zinc-200 bg-zinc-50 text-zinc-850 hover:bg-zinc-100'
            }`}
          >
            <Play className="w-3.5 h-3.5 fill-current text-yellow-500" /> Watch Promo Ads
          </button>
        </div>

        {/* Studio footer meta details */}
        <div className="mt-12 pt-6 border-t border-zinc-900/5 dark:border-white/5 flex flex-wrap justify-center gap-x-8 gap-y-2 text-[10px] font-mono tracking-wider text-zinc-400 font-bold uppercase">
          <span>● No Credit Card Required</span>
          <span>● Instant Campaign Ready</span>
          <span>● Localized in Manila, PH</span>
        </div>

      </div>
    </section>
  );
}
