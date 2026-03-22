import React from 'react';
import { motion } from 'motion/react';
import { Clock, Infinity, Heart, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export const QuantumTimeline: React.FC = () => {
  const [activeTimeMode, setActiveTimeMode] = React.useState<'CHRONOS' | 'KAIROS' | 'AION'>('CHRONOS');

  const timeModes = [
    { id: 'CHRONOS', name: 'Chronos', icon: Clock, desc: 'Linear Time' },
    { id: 'KAIROS', name: 'Kairos', icon: Heart, desc: 'Emotional Time' },
    { id: 'AION', name: 'Aion', icon: Infinity, desc: 'Infinite Looping Time' },
  ];

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] mb-2 opacity-50">Quantum Timeline Editing</h3>
          <p className="text-[10px] opacity-30">Threeeyed OS Temporal Engine v1.0</p>
        </div>
        <div className="flex gap-2">
          {timeModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActiveTimeMode(mode.id as any)}
              className={cn(
                "px-4 py-2 rounded-lg border text-[10px] uppercase tracking-widest transition-all duration-500 flex items-center gap-2",
                activeTimeMode === mode.id 
                  ? "bg-gold-500/20 border-gold-500 text-gold-500" 
                  : "bg-white/5 border-white/10 text-white/40 hover:text-white/60"
              )}
            >
              <mode.icon size={12} />
              {mode.name}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-64 bg-black/40 border border-white/10 rounded-xl overflow-hidden">
        {/* Timeline Grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="h-full w-full grid grid-cols-12 gap-px">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border-r border-white/20" />
            ))}
          </div>
        </div>

        {/* Waveform Visualization */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-full h-32 opacity-30">
            <motion.path 
              d="M0 64 Q 100 0, 200 64 T 400 64 T 600 64 T 800 64 T 1000 64"
              fill="none" stroke="currentColor" strokeWidth="1"
              className={activeTimeMode === 'CHRONOS' ? 'text-blue-400' : activeTimeMode === 'KAIROS' ? 'text-gold-500' : 'text-purple-400'}
              animate={{ 
                d: activeTimeMode === 'KAIROS' 
                  ? "M0 64 Q 50 128, 100 64 T 200 64 T 300 64 T 400 64 T 500 64" 
                  : activeTimeMode === 'AION'
                  ? "M0 64 Q 200 0, 400 64 T 800 64 T 1200 64"
                  : "M0 64 Q 100 0, 200 64 T 400 64 T 600 64 T 800 64 T 1000 64"
              }}
              transition={{ duration: 1, ease: "easeInOut" }}
            />
          </svg>
        </div>

        {/* Playhead */}
        <motion.div 
          className="absolute top-0 bottom-0 w-px bg-gold-500 z-10"
          animate={{ left: ['0%', '100%'] }}
          transition={{ duration: activeTimeMode === 'KAIROS' ? 10 : 4, repeat: Infinity, ease: "linear" }}
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-gold-500 rounded-full shadow-[0_0_10px_rgba(242,125,38,0.5)]" />
        </motion.div>

        {/* Fractal Arrangement Overlay */}
        {activeTimeMode === 'AION' && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1)_0%,transparent_70%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 border border-purple-500/20 rounded-full animate-ping" />
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-4">
          <div className="flex flex-col">
            <span className="text-[8px] uppercase tracking-widest opacity-30 mb-1">Current Mode</span>
            <span className="text-[10px] uppercase tracking-widest text-gold-500">{activeTimeMode} Engine Engaged</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] uppercase tracking-widest opacity-30 mb-1">Temporal Resolution</span>
            <span className="text-[10px] uppercase tracking-widest">960 PPQ</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-white/5 border border-white/10 rounded-lg text-white/40 hover:text-gold-500 transition-colors">
            <Zap size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};
