import React from 'react';
import { motion } from 'motion/react';
import { MythKnob, GlyphButton } from './Controls';
import { SpiralFlowVisualizer } from './Visualizers';
import { Waves, Wind, RotateCw, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export const MotuFlow: React.FC = () => {
  return (
    <div className="flex flex-col h-full">
      {/* TOP THIRD: Identity & Macro */}
      <div className="h-1/3 p-6 flex flex-col gap-4 border-b border-crystal/5 bg-obsidian/20">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-light tracking-[0.3em] text-gold gold-glow">MOTUFLOW</h2>
            <p className="text-[10px] text-crystal/40 uppercase tracking-widest mt-1 italic">“Where sound learns to move.”</p>
          </div>
          <div className="flex gap-2">
            <GlyphButton label="Stream" active glyph="≋" />
            <GlyphButton label="Surge" glyph="⚡" />
            <GlyphButton label="Whirlpool" glyph="🌀" />
            <GlyphButton label="Ascension" glyph="▲" />
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <SpiralFlowVisualizer />
          </div>
          <div className="flex gap-12 z-10">
            <div className="flex flex-col items-center">
              <span className="text-[8px] uppercase tracking-widest text-gold/40 mb-1">RMS</span>
              <div className="w-1 h-12 bg-obsidian border border-gold/20 rounded-full overflow-hidden">
                <motion.div className="w-full bg-gold/60" initial={{ height: '0%' }} animate={{ height: '45%' }} />
              </div>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[8px] uppercase tracking-widest text-gold/40 mb-1">Peak</span>
              <div className="w-1 h-12 bg-obsidian border border-gold/20 rounded-full overflow-hidden">
                <motion.div className="w-full bg-gold/80" initial={{ height: '0%' }} animate={{ height: '65%' }} />
              </div>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[8px] uppercase tracking-widest text-gold/40 mb-1">Transient</span>
              <div className="w-1 h-12 bg-obsidian border border-gold/20 rounded-full overflow-hidden">
                <motion.div className="w-full bg-crystal/60" initial={{ height: '0%' }} animate={{ height: '30%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MIDDLE THIRD: Core Controls */}
      <div className="h-1/3 grid grid-cols-3 gap-px bg-crystal/5">
        {/* Engine 1: Flow Dynamics */}
        <div className="bg-void p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <RotateCw size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Flow Dynamics</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <MythKnob label="Threshold" value={-18} min={-60} max={0} className="scale-90" />
            <MythKnob label="Ratio" value={4} min={1} max={20} className="scale-90" />
            <MythKnob label="Speed" value={45} className="scale-90" />
          </div>
          <div className="flex justify-around mt-auto">
            <button className="text-[8px] uppercase tracking-widest text-gold border border-gold/30 px-2 py-1 faceted">S-Curve</button>
            <button className="text-[8px] uppercase tracking-widest text-crystal/30 px-2 py-1 faceted">Exp</button>
            <button className="text-[8px] uppercase tracking-widest text-crystal/30 px-2 py-1 faceted">Log</button>
          </div>
        </div>

        {/* Engine 2: Harmonic Currents */}
        <div className="bg-void p-6 flex flex-col gap-6 border-x border-crystal/5">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <Zap size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Harmonic Currents</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <MythKnob label="Low" value={30} glyph="𓏢" className="scale-90" />
            <MythKnob label="Mid" value={65} glyph="𓆸" className="scale-90" />
            <MythKnob label="High" value={45} glyph="𓊖" className="scale-90" />
          </div>
          <div className="text-[8px] text-center text-crystal/20 uppercase tracking-[0.3em] mt-auto">Tri-Band Current Split</div>
        </div>

        {/* Engine 3: Motion Depth */}
        <div className="bg-void p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <Waves size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Motion Depth</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <MythKnob label="Rate" value={12} glyph="𓀀" className="scale-90" />
            <MythKnob label="Depth" value={75} glyph="𓉐" className="scale-90" />
            <MythKnob label="Shape" value={50} glyph="𓏲" className="scale-90" />
          </div>
          <div className="flex justify-around mt-auto">
             <div className="text-[8px] text-gold">Spiral</div>
             <div className="text-[8px] text-crystal/20">Pulse</div>
             <div className="text-[8px] text-crystal/20">Wave</div>
          </div>
        </div>
      </div>

      {/* BOTTOM THIRD: Advanced & Glyph Matrix */}
      <div className="h-1/3 p-6 grid grid-cols-12 gap-8 bg-obsidian/40">
        {/* Glyph Matrix (3x3) */}
        <div className="col-span-4 flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Glyph Matrix (3×3)</div>
          <div className="grid grid-cols-3 grid-rows-3 gap-2 flex-1">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="bg-void border border-gold/10 faceted flex items-center justify-center group hover:border-gold/40 transition-colors cursor-pointer">
                <div className={cn("w-1.5 h-1.5 rounded-full", i % 4 === 0 ? "bg-gold shadow-[0_0_5px_#D4AF37]" : "bg-crystal/5")} />
              </div>
            ))}
          </div>
        </div>

        {/* Modulation Rates */}
        <div className="col-span-4 flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Modulation Rates</div>
          <div className="flex flex-col gap-4 justify-center flex-1">
            <div className="flex items-center justify-between">
              <span className="text-[9px] text-crystal/40">Slow</span>
              <div className="w-32 h-1 bg-crystal/5 rounded-full"><div className="w-1/4 h-full bg-gold/40" /></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] text-crystal/40">Medium</span>
              <div className="w-32 h-1 bg-crystal/5 rounded-full"><div className="w-2/3 h-full bg-gold/60" /></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[9px] text-crystal/40">Fast</span>
              <div className="w-32 h-1 bg-crystal/5 rounded-full"><div className="w-1/2 h-full bg-gold/80" /></div>
            </div>
          </div>
        </div>

        {/* Master Trim */}
        <div className="col-span-4 flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Master Imprint</div>
          <div className="flex-1 flex flex-col justify-center gap-6">
            <div className="flex justify-around">
              <MythKnob label="Mix" value={35} className="scale-75" />
              <MythKnob label="Trim" value={0} className="scale-75" />
            </div>
            <div className="flex items-center gap-3 bg-gold/5 border border-gold/20 p-2 faceted">
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-[8px] uppercase tracking-widest text-gold">Safety Limiter Active</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

