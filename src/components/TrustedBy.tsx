/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ThemeMode } from '../types';

interface TrustedByProps {
  theme: ThemeMode;
}

export default function TrustedBy({ theme }: TrustedByProps) {
  const isDark = theme === 'midnight';

  const companies = [
    {
      name: 'Acme',
      logo: (
        <svg className="h-5 w-auto" viewBox="0 0 120 30" fill="currentColor">
          <path d="M15 5 L25 25 L5 25 Z" className="text-blue-500 fill-current" />
          <text x="35" y="21" fontFamily="Outfit, system-ui, sans-serif" fontWeight="800" fontSize="16" letterSpacing="0.05em">ACME</text>
        </svg>
      )
    },
    {
      name: 'LUMEN',
      logo: (
        <svg className="h-5 w-auto" viewBox="0 0 120 30" fill="currentColor">
          <circle cx="15" cy="15" r="7" stroke="currentColor" strokeWidth="2.5" fill="none" className="text-yellow-500" />
          <line x1="15" y1="5" x2="15" y2="25" stroke="currentColor" strokeWidth="1.5" className="text-yellow-500" />
          <line x1="5" y1="15" x2="25" y2="15" stroke="currentColor" strokeWidth="1.5" className="text-yellow-500" />
          <text x="35" y="21" fontFamily="Outfit, system-ui, sans-serif" fontWeight="500" fontSize="15" letterSpacing="0.2em">LUMEN</text>
        </svg>
      )
    },
    {
      name: 'Nova',
      logo: (
        <svg className="h-5 w-auto" viewBox="0 0 120 30" fill="currentColor">
          <path d="M5 15 L15 5 L25 15 L15 25 Z" className="text-red-500 fill-current" />
          <text x="35" y="21" fontFamily="Outfit, system-ui, sans-serif" fontWeight="700" fontSize="15" letterSpacing="0.1em">NOVA</text>
        </svg>
      )
    },
    {
      name: 'PULSE',
      logo: (
        <svg className="h-5 w-auto" viewBox="0 0 120 30" fill="currentColor">
          <path d="M5 15 L10 15 L13 8 L17 22 L20 15 L25 15" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" className="text-blue-400" />
          <text x="35" y="21" fontFamily="Outfit, system-ui, sans-serif" fontWeight="900" fontSize="15" letterSpacing="0.15em">PULSE</text>
        </svg>
      )
    },
    {
      name: 'atelier',
      logo: (
        <svg className="h-5 w-auto" viewBox="0 0 120 30" fill="currentColor">
          <circle cx="15" cy="15" r="3" className="text-yellow-500 fill-current" />
          <circle cx="15" cy="15" r="8" stroke="currentColor" strokeWidth="1" fill="none" className="text-slate-400" />
          <text x="32" y="20" fontFamily="Playfair Display, Georgia, serif" fontWeight="400" fontSize="15" fontStyle="italic" letterSpacing="0.05em">atelier</text>
        </svg>
      )
    }
  ];

  return (
    <section id="trusted-by" className="relative z-10 w-full py-12 border-t border-b border-zinc-900/10 dark:border-white/10 overflow-hidden select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        
        <div className="md:col-span-4">
          <p className="font-mono text-[9px] font-extrabold tracking-[0.3em] uppercase text-zinc-400 dark:text-zinc-500">
            03 // PARTNER ECOSYSTEM
          </p>
          <span className={`text-xs font-semibold ${isDark ? 'text-zinc-400' : 'text-zinc-600'} mt-1 block`}>
            Trusted by pioneering design firms & agencies worldwide.
          </span>
        </div>
        
        {/* Horizontal Marquee / Alignments */}
        <div className="md:col-span-8 flex flex-wrap items-center justify-start gap-x-12 gap-y-6">
          {companies.map((co) => (
            <motion.div
              key={co.name}
              whileHover={{ y: -1 }}
              className={`opacity-40 hover:opacity-100 transition-opacity duration-200 ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}
            >
              {co.logo}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
