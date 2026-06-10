/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Heart, Globe, Flame, Shield, MapPin } from 'lucide-react';
import { ThemeMode } from '../types';

interface LocalAdvantageProps {
  theme: ThemeMode;
}

export default function LocalAdvantage({ theme }: LocalAdvantageProps) {
  const isDark = theme === 'midnight';

  const advantages = [
    {
      id: 'adv-1',
      num: '01',
      title: 'Language-aware AI',
      description: 'Our engine communicates naturally. Seamlessly alternate between formal English, deep Tagalog, or typical daily Taglish slang to align with your brand voice.',
      color: 'text-blue-500',
      tag: 'LINGUISTIC DEPT'
    },
    {
      id: 'adv-2',
      num: '02',
      title: 'Cultural relevance',
      description: 'Craft templates pre-loaded with local humor, conversational vibes, trending cultural dynamics, and deep respect for Filipino values.',
      color: 'text-yellow-400',
      tag: 'CULTURAL ANCHOR'
    },
    {
      id: 'adv-3',
      num: '03',
      title: 'Market-focused targeting',
      description: 'Optimized files made to stream beautifully even during poor bandwidth. Seamless integration with regional shipping, COD terms, and GCash checkouts.',
      color: 'text-red-500',
      tag: 'COMMERCE ENGINE'
    }
  ];

  return (
    <section id="local-advantage-section" className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20 border-t border-zinc-900/10 dark:border-white/10 select-none">
      
      {/* Structural layout with a stunning red/yellow/blue flag ribbon bar */}
      <div className="flex h-1.5 w-full mb-12">
        <div className="bg-blue-600 flex-1" />
        <div className="bg-yellow-400 flex-1" />
        <div className="bg-red-500 flex-1" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-14 text-left">
        <div className="lg:col-span-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-yellow-500 block mb-2">
            04 // THE LOCAL ADVANTAGE
          </span>
          <h3 className={`font-sans text-3xl md:text-4xl font-black tracking-tight uppercase leading-none ${isDark ? 'text-white' : 'text-zinc-950'}`}>
            BUILT FOR<br />THE PHILIPPINES
          </h3>
        </div>
        <div className="lg:col-span-8 lg:pt-6">
          <p className={`font-sans text-sm sm:text-base leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-650'}`}>
            Avoid generic translations and standard Western layouts. AI Pinas Creatives structures your communication with native visual accents and authentic customer phrasing.
          </p>
        </div>
      </div>

      {/* Advantage Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {advantages.map((adv) => (
          <motion.div
            key={adv.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`border p-6 rounded-none relative overflow-hidden transition-all text-left ${
              isDark
                ? 'border-zinc-800 bg-zinc-900/30'
                : 'border-zinc-900/10 bg-white'
            }`}
          >
            {/* Background design accents */}
            <div className="absolute top-4 right-6 text-[32px] font-bold font-mono opacity-10">
              {adv.num}
            </div>

            <div className={`text-[10px] font-mono font-black ${adv.color} tracking-widest uppercase mb-4`}>
              {adv.tag}
            </div>

            <h4 className={`text-base font-sans font-black uppercase tracking-wider mb-3 ${isDark ? 'text-white' : 'text-zinc-950'}`}>
              {adv.title}
            </h4>

            <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-600'}`}>
              {adv.description}
            </p>

            <div className="mt-6 pt-4 border-t border-zinc-900/5 dark:border-white/5 flex items-center gap-2 text-[9px] font-mono text-zinc-500">
              <MapPin className="w-3 h-3 text-red-500" />
              <span>ACTIVE REGION: PH CORE</span>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
