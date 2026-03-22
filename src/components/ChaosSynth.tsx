import React from 'react';
import { motion } from 'motion/react';
import { MythKnob, GlyphButton } from './Controls';
import { ChaosOrbitVisualizer } from './Visualizers2';
import { Zap, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

export const ChaosSynth: React.FC = () => {
  return (
    <div className="flex flex-col h-full">
      {/* TOP THIRD: Identity & Mode (Macro) */}
      <div className="h-1/4 p-6 flex flex-col gap-4 border-b border-crystal/5 bg-obsidian/20">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-light tracking-[0.3em] text-gold gold-glow">CHAOS SYNTH</h2>
            <p className="text-[10px] text-crystal/40 uppercase tracking-widest mt-1 italic">“Order is optional.”</p>
          </div>
          <div className="flex gap-2">
            <GlyphButton label="Fracture" active glyph="𓂉" />
            <GlyphButton label="Orbit" glyph="𓇳" />
            <GlyphButton label="Entropy" glyph="𓆣" />
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-between z-10">
           <div className="flex flex-col gap-1">
              <span className="text-[8px] uppercase tracking-widest text-crystal/20">Active Voices</span>
              <div className="flex gap-1">
                 {[1,2,3,4,5,6].map(v => (
                   <div key={v} className={cn("w-2 h-2 faceted", v <= 3 ? "bg-gold/60 shadow-[0_0_5px_#D4AF37]" : "bg-crystal/5")} />
                 ))}
              </div>
           </div>
           <div className="text-center">
              <div className="text-[10px] text-gold uppercase tracking-[0.5em] mb-1">Entropy State</div>
              <div className="text-lg font-mono text-crystal tracking-widest">UNSTABLE</div>
           </div>
           <div className="flex flex-col gap-1 items-end">
              <span className="text-[8px] uppercase tracking-widest text-crystal/20">CPU Load</span>
              <div className="w-32 h-1 bg-obsidian border border-crystal/5 rounded-full overflow-hidden">
                <motion.div className="h-full bg-gold/40" initial={{ width: '0%' }} animate={{ width: '42%' }} />
              </div>
           </div>
        </div>
      </div>

      {/* MIDDLE THIRD: Core Controls (Three Rings) */}
      <div className="h-2/4 grid grid-cols-12 gap-px bg-crystal/5">
        {/* Core 1: Oscillator Cluster */}
        <div className="col-span-3 bg-void p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <Zap size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Oscillator Cluster</span>
          </div>
          <div className="flex flex-col gap-6 flex-1 justify-center">
            <div className="flex items-center justify-between">
               <MythKnob label="Analog" value={80} glyph="𓏢" className="scale-75" />
               <MythKnob label="Chaos" value={15} glyph="𓆵" className="scale-50" />
            </div>
            <div className="flex items-center justify-between">
               <MythKnob label="Wavetable" value={40} glyph="𓇚" className="scale-75" />
               <MythKnob label="Chaos" value={65} glyph="𓆵" className="scale-50" />
            </div>
            <div className="flex items-center justify-between">
               <MythKnob label="Noise" value={20} glyph="𓊖" className="scale-75" />
               <MythKnob label="Chaos" value={90} glyph="𓆵" className="scale-50" />
            </div>
          </div>
        </div>

        {/* Center: Chaos Orbit Visualizer */}
        <div className="col-span-6 bg-void relative flex flex-col items-center justify-center p-4 border-x border-crystal/5">
          <div className="w-full h-full opacity-80">
            <ChaosOrbitVisualizer />
          </div>
          <div className="absolute top-6 flex gap-8">
             <div className="px-3 py-1 border border-gold/20 bg-gold/5 faceted text-[8px] text-gold uppercase tracking-widest">Fracture Active</div>
             <div className="px-3 py-1 border border-crystal/10 bg-crystal/5 faceted text-[8px] text-crystal/40 uppercase tracking-widest">Orbit Locked</div>
          </div>
        </div>

        {/* Core 2: Chaos Modulation Engine */}
        <div className="col-span-3 bg-void p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <RefreshCw size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Modulation Engine</span>
          </div>
          <div className="flex flex-col gap-8 flex-1 justify-center">
            <div className="flex flex-col gap-2">
               <div className="flex justify-between text-[8px] text-crystal/40 uppercase tracking-widest"><span>Orbit Rate</span><span>1/4</span></div>
               <div className="h-1 bg-crystal/5 rounded-full overflow-hidden"><motion.div className="h-full bg-gold/60" animate={{ x: [-100, 100] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} /></div>
            </div>
            <div className="flex flex-col gap-2">
               <div className="flex justify-between text-[8px] text-crystal/40 uppercase tracking-widest"><span>Pulse Depth</span><span>72%</span></div>
               <div className="h-1 bg-crystal/5 rounded-full overflow-hidden"><motion.div className="h-full bg-gold/40" animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 0.5, repeat: Infinity }} /></div>
            </div>
            <div className="flex flex-col gap-2">
               <div className="flex justify-between text-[8px] text-crystal/40 uppercase tracking-widest"><span>Fracture Amt</span><span>Max</span></div>
               <div className="h-1 bg-crystal/5 rounded-full overflow-hidden"><motion.div className="h-full bg-gold/80" animate={{ scaleX: [1, 0.2, 1] }} transition={{ duration: 0.1, repeat: Infinity }} /></div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM THIRD: Distortion & Output (Advanced) */}
      <div className="h-1/4 p-6 grid grid-cols-3 gap-8 bg-obsidian/40">
        {/* Distortion Stages */}
        <div className="flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Creature Distortion</div>
          <div className="flex items-center justify-around flex-1">
             <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 border border-gold/40 bg-gold/10 faceted flex items-center justify-center text-gold text-[10px]">𓄿</div>
                <span className="text-[7px] text-crystal/40 uppercase">Fang</span>
             </div>
             <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 border border-crystal/20 bg-crystal/5 faceted flex items-center justify-center text-crystal/40 text-[10px]">𓆙</div>
                <span className="text-[7px] text-crystal/40 uppercase">Spine</span>
             </div>
             <div className="flex flex-col items-center gap-1">
                <div className="w-8 h-8 border border-crystal/20 bg-crystal/5 faceted flex items-center justify-center text-crystal/40 text-[10px]">𓁹</div>
                <span className="text-[7px] text-crystal/40 uppercase">Halo</span>
             </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="flex flex-col gap-4 border-x border-crystal/5 px-8">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Resonant Filter</div>
          <div className="flex items-center justify-around flex-1">
             <MythKnob label="Cutoff" value={65} className="scale-90" />
             <MythKnob label="Res" value={42} className="scale-90" />
          </div>
        </div>

        {/* Final Output */}
        <div className="flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Final Imprint</div>
          <div className="flex-1 flex flex-col justify-center gap-4">
            <div className="flex justify-around">
              <MythKnob label="Entropy" value={85} className="scale-75" />
              <MythKnob label="Volume" value={70} className="scale-75" />
            </div>
            <div className="flex items-center justify-center gap-4">
               <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                  <span className="text-[7px] text-gold uppercase tracking-widest">Limit</span>
               </div>
               <div className="flex items-center gap-1 opacity-20">
                  <div className="w-2 h-2 bg-crystal rounded-full" />
                  <span className="text-[7px] text-crystal uppercase tracking-widest">Clip</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
