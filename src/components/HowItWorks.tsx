/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Sliders, Play, Check, Send, ArrowRight, Video, Target, MapPin } from 'lucide-react';
import { ThemeMode } from '../types';

interface HowItWorksProps {
  theme: ThemeMode;
}

export default function HowItWorks({ theme }: HowItWorksProps) {
  const isDark = theme === 'midnight';
  const [activeStep, setActiveStep] = React.useState<number>(1);
  const [typedInput, setTypedInput] = React.useState<string>("Best Mango Shake in Cebu, 20% Off this weekend!");
  const [editorHue, setEditorHue] = React.useState<number>(12); // Slider to customize
  const [isDoneSimulating, setIsDoneSimulating] = React.useState<boolean>(false);

  const steps = [
    {
      number: 1,
      title: "Input details & idea",
      description: "Describe your product, highlight key offers, or paste a website link in plain Taglish or English.",
      short: "Idea Input"
    },
    {
      number: 2,
      title: "AI generates video",
      description: "Our localized engine creates human-like scripts, selects visual trends, and pairs voiceovers instantly.",
      short: "AI Render"
    },
    {
      number: 3,
      title: "Optimize & customize",
      description: "Perfect the hooks, adjust styling guidelines, or change color accents seamlessly with immediate live preview.",
      short: "Refine"
    },
    {
      number: 4,
      title: "Launch globally",
      description: "Export high-converting vertical and landscape videos ready for TikTok, Facebook Ads, and Reels.",
      short: "Launch"
    }
  ];

  return (
    <section id="how-it-works-section" className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20 border-t border-zinc-900/10 dark:border-white/10 select-none">
      
      {/* Brutalist Section Header */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16 items-start">
        <div className="md:col-span-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.4em] text-red-500 block mb-2">
            02 // SYSTEM SEQUENCE
          </span>
          <h3 className={`font-sans text-3xl md:text-4xl font-black tracking-tight uppercase leading-none ${isDark ? 'text-white' : 'text-zinc-950'}`}>
            HOW IT WORKS
          </h3>
        </div>
        <div className="md:col-span-8 md:pt-6">
          <p className={`font-sans text-sm sm:text-base leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-650'}`}>
            Go from a simple text prompt to a fully produced high-converting video ad campaign in four steps. Engineered specifically to convert local social media traffic.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Side: Stepper controls */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {steps.map((st) => (
            <div
              key={st.number}
              onClick={() => setActiveStep(st.number)}
              className={`p-5 border transition-all duration-300 cursor-pointer text-left relative overflow-hidden group ${
                activeStep === st.number
                  ? isDark
                    ? 'border-blue-500 bg-zinc-900/50 shadow-[4px_4px_0px_#2563EB]'
                    : 'border-blue-600 bg-white shadow-[4px_4px_0px_#2563EB]'
                  : isDark
                  ? 'border-zinc-800 bg-zinc-950/25 hover:border-zinc-700'
                  : 'border-zinc-200 bg-white hover:border-zinc-300'
              }`}
            >
              {/* Colored side bar based on current step index to inject red/yellow/blue */}
              <div 
                className={`absolute left-0 top-0 bottom-0 w-[4px] transition-all ${
                  activeStep === st.number
                    ? st.number === 1 ? 'bg-blue-600' : st.number === 2 ? 'bg-yellow-400' : st.number === 3 ? 'bg-red-500' : 'bg-green-500'
                    : 'bg-transparent'
                }`} 
              />

              <div className="flex items-start gap-4">
                <span className={`font-mono text-xs font-black px-2.5 py-1 ${
                  activeStep === st.number
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                    : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
                }`}>
                  0{st.number}
                </span>

                <div className="flex-1">
                  <h4 className={`font-sans text-sm font-black uppercase tracking-wider ${
                    activeStep === st.number ? (isDark ? 'text-white' : 'text-zinc-950') : 'text-zinc-500'
                  }`}>
                    {st.title}
                  </h4>
                  <p className={`text-xs mt-1.5 leading-relaxed transition-opacity ${
                    activeStep === st.number ? 'opacity-100' : 'opacity-60'
                  }`}>
                    {st.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Side: Interactive Smart Sandbox Mobile Ad Rendering Studio */}
        <div className="lg:col-span-7 flex justify-center">
          <div className={`w-[290px] h-[520px] rounded-[36px] border-[8px] border-zinc-950 relative overflow-hidden shadow-2xl flex flex-col justify-between ${
            isDark ? 'bg-zinc-900 text-white' : 'bg-zinc-50 text-zinc-900'
          }`}>
            
            {/* Camera notch */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-28 h-4 bg-zinc-950 rounded-full z-30" />

            {/* Top Bar Status */}
            <div className="flex justify-between px-6 pt-3 pb-2 text-[8px] font-mono font-bold tracking-widest text-zinc-400 select-none z-20">
              <span>9:41 AM</span>
              <span>AI_PINAS_GEN_V2</span>
            </div>

            {/* Simulated UI Screens per Step */}
            <div className="flex-1 p-5 flex flex-col justify-between z-10">
              
              {/* Dynamic Interactive Panel */}
              <div className="flex-1 flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {activeStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-left flex flex-col gap-3"
                    >
                      <div className="flex items-center gap-1.5 text-blue-500">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-mono uppercase tracking-wider font-extrabold">CREATIVE SEED</span>
                      </div>
                      <h4 className="font-sans text-sm font-semibold tracking-tight uppercase">Enter Your Idea</h4>
                      <p className="text-[10px] text-zinc-450 leading-relaxed">Let's prototype your next social media video advertisement campaign.</p>
                      
                      <div className="p-3 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-xs font-mono rounded-none">
                        <textarea
                          value={typedInput}
                          onChange={(e) => setTypedInput(e.target.value)}
                          placeholder="Type product idea..."
                          className="w-full bg-transparent resize-none border-none outline-none text-[10px]"
                          rows={3}
                        />
                      </div>
                      <div className="text-[9px] text-zinc-400 italic">
                        💡 Tip: Keep it natural!
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-center flex flex-col items-center gap-4 py-4"
                    >
                      <div className="w-12 h-12 rounded-full border-4 border-yellow-400/20 border-t-yellow-400 animate-spin flex items-center justify-center mb-1" />
                      <span className="text-[10px] font-mono uppercase tracking-widest text-yellow-500 font-extrabold animate-pulse">
                        GENERATING HIGH-CONVERTING SCRIPT...
                      </span>
                      
                      <div className="w-full p-3 bg-zinc-950 text-emerald-400 font-mono text-[9px] rounded-none border border-zinc-800 text-left space-y-1">
                        <div>&gt; analyzing demographic hook... ok</div>
                        <div>&gt; localizing cultural terms... Taglish opt.</div>
                        <div>&gt; composing audio overlay... ready</div>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-left flex flex-col gap-3"
                    >
                      <div className="flex items-center gap-1.5 text-red-500">
                        <Sliders className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-mono uppercase tracking-wider font-extrabold">FINE-TUNE HUD</span>
                      </div>
                      <h4 className="font-sans text-xs font-semibold tracking-tight uppercase">Aesthetic Accent Controller</h4>
                      
                      <div className="space-y-3 pt-2">
                        <div>
                          <div className="flex justify-between text-[9px] font-mono dark:text-zinc-450 mb-1">
                            <span>VIBRANCY INDEX</span>
                            <span>{editorHue * 10}%</span>
                          </div>
                          <input 
                            type="range" 
                            min="1" 
                            max="20" 
                            value={editorHue} 
                            onChange={(e) => setEditorHue(Number(e.target.value))}
                            className="w-full accent-red-500 bg-zinc-700 h-1 rounded"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-[9px] font-mono dark:text-zinc-450 mb-1">
                            <span>TEMPO (SPEED OPT.)</span>
                            <span>SHORT (15s)</span>
                          </div>
                          <div className="flex gap-1.5">
                            {['15s', '35s', '60s'].map((time) => (
                              <button 
                                key={time} 
                                className={`text-[8px] font-bold p-1 flex-1 uppercase tracking-wider ${
                                  time === '15s' ? 'bg-red-500 text-white' : 'bg-zinc-800 text-zinc-400'
                                }`}
                              >
                                {time}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="text-center flex flex-col items-center justify-center gap-4 py-4"
                    >
                      <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white scale-105 shadow-lg shadow-green-500/20">
                        <Check className="w-6 h-6 stroke-[3]" />
                      </div>
                      <div className="text-zinc-950 dark:text-white">
                        <h4 className="font-sans text-xs uppercase tracking-widest font-black leading-none">EXPORT READY</h4>
                        <p className="text-[10px] text-zinc-400 tracking-tight mt-1">High conversion optimization score: 98%</p>
                      </div>

                      <button 
                        onClick={() => {
                          setIsDoneSimulating(true);
                          setTimeout(() => setIsDoneSimulating(false), 2000);
                        }}
                        className="bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-[9px] uppercase tracking-wider font-extrabold py-2 px-4 rounded-none w-full"
                      >
                        {isDoneSimulating ? "🎉 COMPILING..." : "🚀 RUN ADS CAMPAIGN"}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Smart Bottom Video Mockup Card */}
              <div className="mt-4 p-3 border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-950/50 flex items-center gap-3">
                <div className="w-10 h-10 bg-zinc-900 rounded-none relative overflow-hidden flex items-center justify-center shrink-0">
                  <Video className="w-4 h-4 text-zinc-400 z-10" />
                  <div className="absolute inset-0 bg-blue-600/20 mix-blend-color" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <div className="text-[10px] font-bold truncate tracking-tight uppercase">
                    {typedInput || "Cebu Mango Promo ad"}
                  </div>
                  <div className="text-[8px] font-mono text-zinc-400 flex items-center gap-1.5 mt-0.5">
                    <span className="w-1 h-1 rounded-full bg-red-500" />
                    <span>AUDIO STRETCHED</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Smart Navigation hint */}
            <div className="p-4 border-t border-zinc-800 bg-zinc-950 flex justify-between items-center text-[8px] font-mono tracking-widest text-zinc-500">
              <span>STEP 0{activeStep} / 04</span>
              <button 
                onClick={() => setActiveStep((prev) => (prev % 4) + 1)}
                className="text-yellow-400 hover:text-white flex items-center gap-1 font-bold text-[8px]"
              >
                NEXT STEP <ArrowRight className="w-2.5 h-2.5" />
              </button>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
}
