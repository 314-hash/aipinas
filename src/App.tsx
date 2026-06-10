/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeatureGrid from './components/FeatureGrid';
import HowItWorks from './components/HowItWorks';
import VideoShowcase from './components/VideoShowcase';
import LocalAdvantage from './components/LocalAdvantage';
import TrustedBy from './components/TrustedBy';
import FinalCTA from './components/FinalCTA';
import FooterBanner from './components/FooterBanner';
import { ThemeMode } from './types';

export default function App() {
  const [theme, setTheme] = React.useState<ThemeMode>('midnight');
  const [layoutStyle, setLayoutStyle] = React.useState<'verdant-3col' | 'pinas-4col'>('verdant-3col');
  const [headlineText, setHeadlineText] = React.useState<string>('Turn Ideas Into ___ Video Ads');
  const [accentWord, setAccentWord] = React.useState<string>('High-Converting');
  const [subHeadlineText, setSubHeadlineText] = React.useState<string>(
    'AI-powered video advertising built for Filipino businesses — faster, smarter, and more effective.'
  );

  const isDark = theme === 'midnight';

  return (
    <div 
      className={`min-h-screen relative w-full transition-colors duration-300 overflow-x-hidden ${
        isDark ? 'bg-zinc-950 text-white' : 'bg-artistic-light text-zinc-900'
      }`}
    >
      {/* Structural Architectural Grid Lines incorporating White, Yellow, Red, and Blue accents */}
      <div className="absolute inset-y-0 left-[12%] w-[1px] bg-blue-600/10 dark:bg-blue-400/10 pointer-events-none z-0" />
      <div className="absolute inset-y-0 left-[24%] w-[1px] bg-amber-400/10 dark:bg-amber-400/10 pointer-events-none z-0 hidden md:block" />
      <div className="absolute inset-y-0 right-[24%] w-[1px] bg-red-500/10 dark:bg-red-500/10 pointer-events-none z-0 hidden md:block" />
      <div className="absolute inset-y-0 right-[12%] w-[1px] bg-blue-600/10 dark:bg-blue-400/10 pointer-events-none z-0" />

      {/* Floating Header Component */}
      <Navbar 
        theme={theme} 
        setTheme={setTheme} 
        layoutStyle={layoutStyle} 
        setLayoutStyle={setLayoutStyle} 
      />

      {/* Hero Section */}
      <HeroSection 
        theme={theme}
        headlineText={headlineText}
        setHeadlineText={setHeadlineText}
        accentWord={accentWord}
        setAccentWord={setAccentWord}
        subHeadlineText={subHeadlineText}
        setSubHeadlineText={setSubHeadlineText}
      />

      {/* Product Feature Widget Showcase Grid */}
      <FeatureGrid 
        theme={theme} 
        layoutStyle={layoutStyle} 
      />

      {/* Section 3: How It Works */}
      <HowItWorks theme={theme} />

      {/* Section 4: Video Showcase */}
      <VideoShowcase theme={theme} />

      {/* Section 5: Local Advantage */}
      <LocalAdvantage theme={theme} />

      {/* Partners Brand Section */}
      <TrustedBy theme={theme} />

      {/* Final CTA Section */}
      <FinalCTA theme={theme} />

      {/* Footer Branding Banner */}
      <FooterBanner theme={theme} />
    </div>
  );
}

