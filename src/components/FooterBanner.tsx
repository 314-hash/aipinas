/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sun, Star, ExternalLink, Mail, Github, Globe } from 'lucide-react';
import { ThemeMode } from '../types';

interface FooterBannerProps {
  theme: ThemeMode;
}

export default function FooterBanner({ theme }: FooterBannerProps) {
  const isDark = theme === 'midnight';

  return (
    <footer id="footer-banner" className={`relative z-10 w-full pt-20 pb-12 transition-colors duration-300 border-t ${
      isDark 
        ? 'bg-zinc-950/20 border-white/5 text-zinc-400' 
        : 'bg-artistic-light border-zinc-900/10 text-zinc-600'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-start select-none">
        
        {/* Stark Section Header Info */}
        <div className="mb-12 w-full">
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-zinc-400 dark:text-zinc-550 block mb-2">
            04 // SIGN OFF & CONNECT
          </span>
          <h2 className={`font-sans tracking-tight text-3xl font-black uppercase leading-none ${isDark ? 'text-white' : 'text-zinc-950'}`}>
            ELITE AI VIDEO ADVERTISING STUDIO
          </h2>
          <div className="font-mono tracking-[0.15em] text-[10px] font-bold text-blue-500 uppercase mt-2">
            CURATED EXPERIENCES // FOR GLOBAL MARKS
          </div>
        </div>

        {/* Four Columns layout links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full border-t border-zinc-900/10 dark:border-white/5 pt-10 mb-12 text-xs">
          <div>
            <div className="flex flex-col mb-4">
              <span className="text-xs font-mono font-bold opacity-30 leading-none">05</span>
              <h5 className={`font-sans font-black uppercase tracking-wider mt-1 ${isDark ? 'text-white' : 'text-zinc-950'}`}>Product</h5>
            </div>
            <ul className="space-y-2">
              {['AI Generation', 'Dynamic Ad Rendering', 'Engagement Predictor', 'Pricing Plans'].map(i => (
                <li key={i}><a href="#" className="hover:text-amber-500 hover:underline transition-all">{i}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex flex-col mb-4">
              <span className="text-xs font-mono font-bold opacity-30 leading-none">06</span>
              <h5 className={`font-sans font-black uppercase tracking-wider mt-1 ${isDark ? 'text-white' : 'text-zinc-950'}`}>Resources</h5>
            </div>
            <ul className="space-y-2">
              {['Video Strategy Guide', 'ROI Calculator', 'Case Studies', 'AI Ethics Code'].map(i => (
                <li key={i}><a href="#" className="hover:text-amber-500 hover:underline transition-all">{i}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex flex-col mb-4">
              <span className="text-xs font-mono font-bold opacity-30 leading-none">07</span>
              <h5 className={`font-sans font-black uppercase tracking-wider mt-1 ${isDark ? 'text-white' : 'text-zinc-950'}`}>Company</h5>
            </div>
            <ul className="space-y-2">
              {['About AI Pinas', 'Global Brand Story', 'Careers ⚡', 'Inquiries'].map(i => (
                <li key={i}><a href="#" className="hover:text-amber-500 hover:underline transition-all">{i}</a></li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <div className="flex flex-col mb-4">
              <span className="text-xs font-mono font-bold opacity-30 leading-none">08</span>
              <h5 className={`font-sans font-black uppercase tracking-wider mt-1 ${isDark ? 'text-white' : 'text-zinc-950'}`}>Newsletter</h5>
            </div>
            <p className="mb-4 text-[11px] leading-relaxed">
              Join next-generation conversion lines. Subscribe to our studio insights newsletter list.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="SUBMIT EMAIL" 
                className="bg-transparent border border-zinc-900/10 dark:border-white/10 text-[10px] uppercase tracking-wider p-3 rounded-none flex-1 outline-none text-zinc-900 dark:text-white"
              />
              <button className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-extrabold px-4 py-3 rounded-none text-[10px] tracking-wider uppercase hover:bg-zinc-800 transition-colors">
                JOIN
              </button>
            </div>
          </div>
        </div>

        {/* Footer legalities */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full border-t border-zinc-900/10 dark:border-white/5 pt-8 text-[10px] text-zinc-400">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <span className="font-extrabold tracking-widest uppercase dark:text-white">AI PINAS CREATIVES</span>
            <span>© {new Date().getFullYear()} ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Terms</a>
            <span className="text-zinc-350 dark:text-zinc-700">|</span>
            <div className="flex gap-2.5">
              <Mail className="w-3.5 h-3.5 hover:text-zinc-900 dark:hover:text-white cursor-pointer" />
              <Github className="w-3.5 h-3.5 hover:text-zinc-900 dark:hover:text-white cursor-pointer" />
              <Globe className="w-3.5 h-3.5 hover:text-zinc-900 dark:hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
