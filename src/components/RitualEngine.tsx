import React from 'react';
import { motion } from 'motion/react';
import { Eye, Music, Hand, Sparkles, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export const RitualEngine: React.FC = () => {
  const [activeRitual, setActiveRitual] = React.useState<'VISUALS' | 'SOUND' | 'GESTURE'>('VISUALS');

  const ritualModes = [
    { id: 'VISUALS', name: 'Visuals', icon: Eye, desc: 'Real-time Glyphs, Crystal Fractals' },
    { id: 'SOUND', name: 'Sound', icon: Music, desc: 'Reactive Synthesis, Harmonic Motion' },
    { id: 'GESTURE', name: 'Gesture', icon: Hand, desc: 'Live Control, Performance Mode' },
  ];

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] mb-2 opacity-50">Ritual Engine</h3>
          <p className="text-[10px] opacity-30">Threeeyed OS Mythic Performance v1.0</p>
        </div>
        <div className="flex gap-2">
          {ritualModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setActiveRitual(mode.id as any)}
              className={cn(
                "px-4 py-2 rounded-lg border text-[10px] uppercase tracking-widest transition-all duration-500 flex items-center gap-2",
                activeRitual === mode.id 
                  ? "bg-emerald-500/20 border-emerald-500 text-emerald-500" 
                  : "bg-white/5 border-white/10 text-white/40 hover:text-white/60"
              )}
            >
              <mode.icon size={12} />
              {mode.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 relative h-64 bg-black/40 border border-white/10 rounded-xl overflow-hidden flex items-center justify-center">
          {/* Ritual Visualization */}
          {activeRitual === 'VISUALS' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                className="w-32 h-32 border-2 border-emerald-500/30 rounded-full flex items-center justify-center"
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <div className="w-24 h-24 border border-emerald-500/20 rounded-full flex items-center justify-center">
                  <div className="w-16 h-16 border border-emerald-500/10 rounded-full" />
                </div>
              </motion.div>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05)_0%,transparent_70%)]" />
              <div className="text-emerald-500/40 text-4xl font-mono">𓋹</div>
            </div>
          )}

          {activeRitual === 'SOUND' && (
            <div className="absolute inset-0 flex items-center justify-center gap-1">
              {Array.from({ length: 32 }).map((_, i) => (
                <motion.div 
                  key={i}
                  className="w-1 bg-emerald-500/40 rounded-full"
                  animate={{ height: [10, Math.random() * 100 + 20, 10] }}
                  transition={{ duration: 0.5 + Math.random(), repeat: Infinity }}
                />
              ))}
            </div>
          )}

          {activeRitual === 'GESTURE' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div 
                className="w-48 h-48 bg-emerald-500/5 rounded-full border border-emerald-500/10 flex items-center justify-center"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Hand size={48} className="text-emerald-500/20" />
              </motion.div>
              {/* Floating Glyph Nodes */}
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.div 
                  key={i}
                  className="absolute w-2 h-2 bg-emerald-500/40 rounded-full"
                  animate={{ 
                    x: [Math.random() * 200 - 100, Math.random() * 200 - 100],
                    y: [Math.random() * 200 - 100, Math.random() * 200 - 100],
                    opacity: [0.2, 0.8, 0.2]
                  }}
                  transition={{ duration: 3 + Math.random() * 2, repeat: Infinity }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <h4 className="text-[10px] uppercase tracking-widest opacity-50 mb-4">Ritual Mapping</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-[10px] uppercase tracking-wider">
                <span>Chaos Modulation</span>
                <span className="text-emerald-500">Active</span>
              </div>
              <div className="flex justify-between items-center text-[10px] uppercase tracking-wider">
                <span>Harmonic Motion</span>
                <span className="text-emerald-500">Linked</span>
              </div>
              <div className="flex justify-between items-center text-[10px] uppercase tracking-wider">
                <span>Reactive Synth</span>
                <span className="text-emerald-500">Engaged</span>
              </div>
            </div>
          </div>
          <button className="w-full py-4 bg-emerald-500/10 border border-emerald-500 text-emerald-500 rounded-xl text-[10px] uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all duration-500 flex items-center justify-center gap-2">
            <Sparkles size={14} />
            Begin Ritual
          </button>
        </div>
      </div>
    </div>
  );
};
