/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sun, Sparkles, LogIn, Menu, X, Check, Monitor } from 'lucide-react';
import { ThemeMode } from '../types';

interface NavbarProps {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  layoutStyle: 'verdant-3col' | 'pinas-4col';
  setLayoutStyle: (style: 'verdant-3col' | 'pinas-4col') => void;
}

export default function Navbar({ theme, setTheme, layoutStyle, setLayoutStyle }: NavbarProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  const isDark = theme === 'midnight';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-900/10 dark:border-white/10 transition-colors duration-300">
      {/* Editorial palette ribbon bar targeting: White, Yellow, Red, Blue */}
      <div className="h-[3px] w-full flex">
        <div className="h-full bg-blue-600 flex-1" />
        <div className="h-full bg-white dark:bg-zinc-900 flex-none w-4" />
        <div className="h-full bg-yellow-400 flex-1" />
        <div className="h-full bg-white dark:bg-zinc-900 flex-none w-4" />
        <div className="h-full bg-red-650 flex-1" />
      </div>

      <nav 
        id="navbar-container"
        className="mx-auto max-w-7xl"
      >
        <div className="flex items-center justify-between px-6 py-4 md:py-5">
          {/* Logo Brand with Stark Minimalist Tag */}
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="font-sans text-xl font-black tracking-tighter leading-none dark:text-white">
                AI_PINAS
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500 leading-none mt-1">
                CREATIVES // DESIGN
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links - Wide Tracked Uppercase */}
          <div className="hidden md:flex items-center gap-2">
            {['Product', 'Solutions', 'Pricing', 'Resources', 'Company'].map((link, idx) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`px-4 py-2 text-[11px] uppercase tracking-widest font-semibold transition-all duration-200 hover:opacity-100 ${
                  idx === 0 
                    ? 'border-b border-zinc-900 dark:border-white opacity-100' 
                    : 'opacity-40 hover:border-b hover:border-zinc-500'
                } ${isDark ? 'text-white' : 'text-zinc-950'}`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* Controls & CTA buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Style & Layout Controls - Sharp Modular Box */}
            <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-0.5">
              <button
                onClick={() => setTheme(isDark ? 'light_corporate' : 'midnight')}
                className={`px-3 py-1.5 text-[9px] uppercase tracking-wider font-extrabold transition-all outline-none ${
                  isDark 
                    ? 'bg-zinc-800 text-yellow-400' 
                    : 'bg-white text-blue-600 shadow-sm'
                }`}
                title="Switch Theme Accent"
              >
                {isDark ? 'Midnight (Blue/Red/Yellow)' : 'White Canvas (Light)'}
              </button>

              <button
                onClick={() => setLayoutStyle(layoutStyle === 'verdant-3col' ? 'pinas-4col' : 'verdant-3col')}
                className="p-1.5 transition-all text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                title="Toggle Columns Layout"
              >
                <Monitor className="h-3.5 w-3.5" />
                <span className="sr-only">Toggle Layout</span>
              </button>
            </div>

            <button className={`text-[11px] uppercase tracking-widest font-bold px-4 py-2 transition-opacity hover:opacity-80 ${
              isDark ? 'text-white' : 'text-zinc-900'
            }`}>
              Log in
            </button>

            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-[10px] uppercase tracking-[0.2em] font-black transition-colors hover:bg-zinc-800 dark:hover:bg-zinc-100"
            >
              Get Started →
            </motion.button>
          </div>

          {/* Mobile responsive toggle icon */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setTheme(isDark ? 'light_corporate' : 'midnight')}
              className="p-2 text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
            >
              <div className="w-4 h-4 bg-gradient-to-tr from-blue-500 to-red-500 rounded-full" />
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 transition-colors ${
                isDark ? 'text-zinc-300 hover:bg-zinc-800/50' : 'text-zinc-700 hover:bg-zinc-100'
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu container overlay - sharp brutalist panel */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`border-t py-6 px-6 md:hidden flex flex-col gap-4 ${
              isDark ? 'border-zinc-800 bg-zinc-950 text-white' : 'border-zinc-200 bg-white text-zinc-900'
            }`}
          >
            {['Product', 'Solutions', 'Pricing', 'Resources', 'Company'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="text-xs uppercase tracking-widest font-bold py-2 hover:opacity-75"
              >
                {link}
              </a>
            ))}
            <hr className={`my-2 ${isDark ? 'border-zinc-800' : 'border-zinc-200'}`} />
            
            {/* View Style Switcher for Mobile */}
            <div className="flex items-center justify-between py-2">
              <span className="text-[10px] uppercase tracking-wider text-zinc-400">Theme Motif</span>
              <button
                onClick={() => setTheme(isDark ? 'light_corporate' : 'midnight')}
                className="px-3 py-1.5 text-[9px] uppercase tracking-wider font-extrabold bg-zinc-100 dark:bg-zinc-900 border border-zinc-205 dark:border-zinc-800 text-zinc-800 dark:text-white"
              >
                {isDark ? 'Midnight (B/Y/R)' : 'White Canvas (Light)'}
              </button>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-[10px] uppercase tracking-wider text-zinc-400">Grid Mode</span>
              <button
                onClick={() => setLayoutStyle(layoutStyle === 'verdant-3col' ? 'pinas-4col' : 'verdant-3col')}
                className="px-3 py-1.5 text-[9px] uppercase tracking-wider font-extrabold bg-zinc-100 dark:bg-zinc-900 border border-zinc-205 dark:border-zinc-800 text-zinc-850 dark:text-zinc-200"
              >
                {layoutStyle === 'verdant-3col' ? '3 Cols' : '4 Cols'}
              </button>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button className="text-[10px] uppercase tracking-widest font-bold flex-1 py-3 text-center border border-zinc-200 dark:border-zinc-800">
                Log in
              </button>
              <button className="text-[10px] uppercase tracking-widest font-bold flex-1 py-3 text-center bg-zinc-900 dark:bg-white text-white dark:text-zinc-950">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </nav>
    </header>
  );
}
