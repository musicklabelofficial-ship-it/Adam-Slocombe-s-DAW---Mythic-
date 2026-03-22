import React from 'react';
import { motion } from 'motion/react';
import { MythKnob, GlyphButton } from './Controls';
import { MonolithicReverbVisualizer } from './Visualizers2';
import { Box, Waves } from 'lucide-react';
import { cn } from '../lib/utils';

export const SacredSpaces: React.FC = () => {
  return (
    <div className="flex flex-col h-full">
      {/* TOP THIRD: Identity & Mode (Macro) */}
      <div className="h-1/4 p-6 flex flex-col gap-4 border-b border-crystal/5 bg-obsidian/20">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-light tracking-[0.3em] text-gold gold-glow">SACRED SPACES</h2>
            <p className="text-[10px] text-crystal/40 uppercase tracking-widest mt-1 italic">“Reverb for the sacred and the strange.”</p>
          </div>
          <div className="flex gap-2">
            <GlyphButton label="Temple" active glyph="𓉐" />
            <GlyphButton label="Obelisk" glyph="𓉶" />
            <GlyphButton label="Void" glyph="𓄿" />
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-between z-10">
           <div className="flex flex-col gap-1">
              <span className="text-[8px] uppercase tracking-widest text-crystal/20">Pre-Delay</span>
              <div className="text-sm font-mono text-gold">42ms</div>
           </div>
           <div className="text-center">
              <div className="text-[10px] text-gold uppercase tracking-[0.5em] mb-1">Ritual Mode</div>
              <div className="text-lg font-mono text-crystal tracking-widest">SPIRAL HALL</div>
           </div>
           <div className="flex flex-col gap-1 items-end">
              <span className="text-[8px] uppercase tracking-widest text-crystal/20">Decay Time</span>
              <div className="text-sm font-mono text-gold">8.4s</div>
           </div>
        </div>
      </div>

      {/* MIDDLE THIRD: Core Controls (Three Planes) */}
      <div className="h-2/4 grid grid-cols-12 gap-px bg-crystal/5">
        {/* Plane 1: Early Geometry */}
        <div className="col-span-3 bg-void p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <Box size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Early Geometry</span>
          </div>
          <div className="flex flex-col gap-8 flex-1 justify-center">
            <MythKnob label="Size" value={75} glyph="𓏲" />
            <MythKnob label="Density" value={40} glyph="𓊖" />
            <div className="flex justify-between text-[8px] text-crystal/40 uppercase tracking-widest">
               <span>Diffusion</span>
               <span className="text-gold">High</span>
            </div>
          </div>
        </div>

        {/* Center: Monolithic Reverb Visualizer */}
        <div className="col-span-6 bg-void relative flex flex-col items-center justify-center p-4 border-x border-crystal/5">
          <div className="w-full h-full opacity-60">
            <MonolithicReverbVisualizer />
          </div>
          <div className="absolute bottom-6 flex gap-12">
             <div className="text-center">
                <div className="text-[9px] text-gold uppercase tracking-widest mb-1">Reflections</div>
                <div className="text-sm font-mono text-crystal/60">Active</div>
             </div>
             <div className="text-center">
                <div className="text-[9px] text-gold uppercase tracking-widest mb-1">Tail Bloom</div>
                <div className="text-sm font-mono text-crystal/60">Radiant</div>
             </div>
          </div>
        </div>

        {/* Plane 2: Late Tail & Harmonics */}
        <div className="col-span-3 bg-void p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <Waves size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Late Tail</span>
          </div>
          <div className="flex flex-col gap-8 flex-1 justify-center">
            <MythKnob label="Decay" value={85} glyph="𓋴" />
            <MythKnob label="Harmonics" value={60} glyph="𓆰" />
            <div className="flex flex-col gap-2">
               <div className="flex justify-between text-[8px] text-crystal/40 uppercase tracking-widest"><span>Damping</span><span>4.2kHz</span></div>
               <div className="h-1 bg-crystal/5 rounded-full overflow-hidden"><div className="w-2/3 h-full bg-gold/40" /></div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM THIRD: Motion & Ritual (Advanced) */}
      <div className="h-1/4 p-6 grid grid-cols-3 gap-8 bg-obsidian/40">
        {/* Motion Section */}
        <div className="flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Space Motion</div>
          <div className="flex items-center justify-around flex-1">
             <MythKnob label="Drift" value={30} className="scale-90" />
             <div className="flex flex-col gap-2">
                {['Still', 'Drift', 'Orbit'].map(m => (
                  <div key={m} className="flex items-center gap-2">
                    <div className={cn("w-1.5 h-1.5 rounded-full", m === 'Drift' ? "bg-gold shadow-[0_0_5px_#D4AF37]" : "bg-crystal/5")} />
                    <span className="text-[8px] uppercase tracking-widest text-crystal/40">{m}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Ritual Modes */}
        <div className="flex flex-col gap-4 border-x border-crystal/5 px-8">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Ritual Resonance</div>
          <div className="flex flex-col gap-2 flex-1 justify-center">
             <button className="px-3 py-1 bg-gold/10 border border-gold/30 text-[9px] text-gold faceted uppercase tracking-widest">Temple</button>
             <button className="px-3 py-1 bg-crystal/5 border border-crystal/10 text-[9px] text-crystal/40 faceted uppercase tracking-widest">Spiral Hall</button>
             <button className="px-3 py-1 bg-crystal/5 border border-crystal/10 text-[9px] text-crystal/40 faceted uppercase tracking-widest">Void Chamber</button>
          </div>
        </div>

        {/* Final Mix */}
        <div className="flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Final Imprint</div>
          <div className="flex-1 flex flex-col justify-center gap-4">
            <div className="flex justify-around">
              <MythKnob label="Mix" value={45} className="scale-75" />
              <MythKnob label="Width" value={100} className="scale-75" />
            </div>
            <div className="flex items-center justify-center gap-2 text-[8px] text-gold/40 uppercase tracking-[0.3em]">
               <div className="w-1 h-1 bg-gold rounded-full" />
               Phase Alignment Active
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
