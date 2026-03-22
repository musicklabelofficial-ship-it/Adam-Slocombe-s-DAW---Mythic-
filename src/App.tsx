import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChaosSynth } from './components/ChaosSynth';
import { MotuFlow } from './components/MotuFlow';
import { Voxcelis } from './components/Voxcelis';
import { SacredSpaces } from './components/SacredSpaces';
import { MasteringOracle } from './components/MasteringOracle';
import { AIBrain } from './components/AIBrain';
import { QuantumTimeline } from './components/QuantumTimeline';
import { RitualEngine } from './components/RitualEngine';
import { cn } from './lib/utils';

export type Domain = 'SOURCE' | 'SHAPE' | 'SUMMIT' | 'META' | 'FUTURE';

import { SplashScreen } from './components/SplashScreen';
import { VisualPackage } from './services/assetService';

export default function App() {
  const [activeDomain, setActiveDomain] = useState<Domain>('SOURCE');
  const [visualPackage, setVisualPackage] = useState<VisualPackage>('HYBRID_MYTH_TECH');
  const [showSplash, setShowSplash] = useState(true);

  // Apply visual mode to body for global styling
  useEffect(() => {
    const bgClass = visualPackage === 'CRYSTAL_ASCENSION' ? 'bg-[#f0f4f8]' : visualPackage === 'OBSIDIAN_RITUAL' ? 'bg-[#050505]' : visualPackage === 'VOID_TECH' ? 'bg-black' : 'bg-[#050505]';
    const textClass = visualPackage === 'CRYSTAL_ASCENSION' ? 'text-slate-900' : visualPackage === 'OBSIDIAN_RITUAL' ? 'text-gold-400' : visualPackage === 'VOID_TECH' ? 'text-emerald-500' : 'text-gold-400';
    document.body.className = cn('transition-colors duration-700 h-screen overflow-hidden', bgClass, textClass);
  }, [visualPackage]);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} visualPackage={visualPackage} />;
  }

  const renderDomainContent = () => {
    switch (activeDomain) {
      case 'SOURCE':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full overflow-y-auto p-6 pb-24">
            <div className="lg:col-span-2 space-y-6">
              <ChaosSynth />
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] mb-4 opacity-50">Ritual Sampler</h3>
                  <div className="h-32 flex items-center justify-center border border-dashed border-white/20 rounded-xl">
                    <span className="text-[10px] opacity-30">AI Transient Extraction Active</span>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] mb-4 opacity-50">Creature Drums</h3>
                  <div className="h-32 flex items-center justify-center border border-dashed border-white/20 rounded-xl">
                    <span className="text-[10px] opacity-30">Body / Bite / Breath Layers</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <AIBrain mode="ALCHEMIST" visualPackage={visualPackage} />
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] mb-4 opacity-50">AI Summoner</h3>
                <input 
                  type="text" 
                  placeholder="Describe to generate..." 
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-xs focus:outline-none focus:border-gold-500/50 transition-colors"
                />
              </div>
            </div>
          </div>
        );
      case 'SHAPE':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full overflow-y-auto p-6 pb-24">
            <div className="space-y-6">
              <MotuFlow />
              <Voxcelis />
            </div>
            <div className="space-y-6">
              <SacredSpaces />
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] mb-4 opacity-50">Temporal Flux</h3>
                <div className="h-48 flex items-center justify-center border border-dashed border-white/20 rounded-xl">
                  <span className="text-[10px] opacity-30">Reverse-Granular Engine Engaged</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'SUMMIT':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full overflow-y-auto p-6 pb-24">
            <div className="lg:col-span-2">
              <MasteringOracle />
            </div>
            <div className="space-y-6">
              <AIBrain mode="ORACLE" visualPackage={visualPackage} />
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl">
                <h3 className="text-xs font-mono uppercase tracking-[0.2em] mb-4 opacity-50">Mix Trinity</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] uppercase tracking-wider">
                    <span>Emotion Awareness</span>
                    <span className="text-gold-500">92%</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gold-500"
                      initial={{ width: 0 }}
                      animate={{ width: '92%' }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'META':
        return (
          <div className="h-full p-6 pb-24">
            <div className="grid grid-cols-3 gap-6 h-full">
              <AIBrain mode="ARCHITECT" visualPackage={visualPackage} />
              <AIBrain mode="ALCHEMIST" visualPackage={visualPackage} />
              <AIBrain mode="ORACLE" visualPackage={visualPackage} />
            </div>
          </div>
        );
      case 'FUTURE':
        return (
          <div className="h-full p-6 pb-24 space-y-6 overflow-y-auto">
            <QuantumTimeline />
            <RitualEngine />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={cn(
      "flex h-screen overflow-hidden selection:bg-gold-500/30",
      visualPackage === 'CRYSTAL_ASCENSION' && "font-sans",
      visualPackage === 'OBSIDIAN_RITUAL' && "font-sans",
      visualPackage === 'VOID_TECH' && "font-mono",
      visualPackage === 'HYBRID_MYTH_TECH' && "font-sans"
    )}>
      <Sidebar 
        activeDomain={activeDomain} 
        setActiveDomain={setActiveDomain} 
        visualPackage={visualPackage}
        setVisualPackage={setVisualPackage}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          activeDomain={activeDomain} 
          visualPackage={visualPackage}
          setVisualPackage={setVisualPackage}
        />
        
        <main className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDomain}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              {renderDomainContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Global Background Elements */}
      <div className="fixed inset-0 pointer-events-none z-[-1]">
        {visualPackage === 'CRYSTAL_ASCENSION' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.8)_0%,transparent_70%)] opacity-50" />
        )}
        {visualPackage === 'OBSIDIAN_RITUAL' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(242,125,38,0.05)_0%,transparent_70%)]" />
        )}
        {visualPackage === 'VOID_TECH' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,255,0,0.02)_0%,transparent_70%)]" />
        )}
        {visualPackage === 'HYBRID_MYTH_TECH' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(242,125,38,0.05)_0%,transparent_70%)]" />
        )}
      </div>
    </div>
  );
}
