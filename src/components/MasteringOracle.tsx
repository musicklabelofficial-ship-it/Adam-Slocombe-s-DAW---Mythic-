import React from 'react';
import { motion } from 'motion/react';
import { MythKnob, GlyphButton } from './Controls';
import { EyeOfHorusAnalyzer } from './Visualizers';
import { Zap, Shield, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export const MasteringOracle: React.FC = () => {
  return (
    <div className="flex flex-col h-full">
      {/* TOP THIRD: Identity & Mode (Macro) */}
      <div className="h-1/4 p-6 flex flex-col gap-4 border-b border-crystal/5 bg-obsidian/20">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-light tracking-[0.3em] text-gold gold-glow">MASTERING ORACLE</h2>
            <p className="text-[10px] text-crystal/40 uppercase tracking-widest mt-1 italic">“Mastering with myth-tech intuition.”</p>
          </div>
          <div className="flex gap-2">
            <GlyphButton label="Ascension" active glyph="𓍝" />
            <GlyphButton label="Obsidian" glyph="𓉹" />
            <GlyphButton label="Balance" glyph="𓏴" />
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-between z-10">
           <div className="flex flex-col gap-1">
              <span className="text-[8px] uppercase tracking-widest text-crystal/20">Input Gain</span>
              <div className="text-sm font-mono text-gold">+0.0dB</div>
           </div>
           <div className="text-center">
              <div className="text-[10px] text-gold uppercase tracking-[0.5em] mb-1">Oracle Confidence</div>
              <div className="text-lg font-mono text-crystal tracking-widest">98.4%</div>
           </div>
           <div className="flex flex-col gap-1 items-end">
              <span className="text-[8px] uppercase tracking-widest text-crystal/20">Output Ceiling</span>
              <div className="text-sm font-mono text-gold">-0.1dB</div>
           </div>
        </div>
      </div>

      {/* MIDDLE THIRD: Core Controls (Three Corridors) */}
      <div className="h-2/4 grid grid-cols-12 gap-px bg-crystal/5">
        {/* Corridor 1: Foundation (Dynamics) */}
        <div className="col-span-3 bg-void p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <Shield size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Foundation</span>
          </div>
          <div className="flex flex-col gap-6 flex-1 justify-center">
            <div className="flex flex-col gap-1">
               <div className="flex justify-between text-[7px] text-crystal/40 uppercase tracking-widest"><span>Low Band</span><span>-2.4dB</span></div>
               <div className="h-1 bg-crystal/5 rounded-full overflow-hidden"><div className="w-1/2 h-full bg-gold/40" /></div>
            </div>
            <div className="flex flex-col gap-1">
               <div className="flex justify-between text-[7px] text-crystal/40 uppercase tracking-widest"><span>Mid Band</span><span>-1.2dB</span></div>
               <div className="h-1 bg-crystal/5 rounded-full overflow-hidden"><div className="w-1/3 h-full bg-gold/60" /></div>
            </div>
            <div className="flex flex-col gap-1">
               <div className="flex justify-between text-[7px] text-crystal/40 uppercase tracking-widest"><span>High Band</span><span>-0.8dB</span></div>
               <div className="h-1 bg-crystal/5 rounded-full overflow-hidden"><div className="w-1/4 h-full bg-gold/80" /></div>
            </div>
            <MythKnob label="Glue" value={45} className="scale-75 mx-auto" />
          </div>
        </div>

        {/* Center: Eye of Horus Analyzer (The Oracle) */}
        <div className="col-span-6 bg-void relative flex flex-col items-center justify-center p-4 border-x border-crystal/5">
          <div className="w-full h-full">
            <EyeOfHorusAnalyzer />
          </div>
          <div className="absolute top-6 flex gap-16">
             <div className="text-center">
                <div className="text-[9px] text-gold uppercase tracking-widest mb-1">LUFS (Int)</div>
                <div className="text-sm font-mono text-crystal">-14.2</div>
             </div>
             <div className="text-center">
                <div className="text-[9px] text-gold uppercase tracking-widest mb-1">True Peak</div>
                <div className="text-sm font-mono text-crystal">-0.3</div>
             </div>
          </div>
        </div>

        {/* Corridor 2: Harmonic & Stereo */}
        <div className="col-span-3 bg-void p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <Zap size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Harmonic & Stereo</span>
          </div>
          <div className="flex flex-col gap-8 flex-1 justify-center">
            <MythKnob label="Obsidian" value={30} glyph="𓉹" />
            <MythKnob label="Width" value={115} glyph="𓇚" />
            <div className="flex justify-around">
               <div className="flex flex-col items-center gap-1">
                  <div className="w-6 h-6 border border-gold/40 bg-gold/10 faceted flex items-center justify-center text-gold text-[8px]">Clean</div>
               </div>
               <div className="flex flex-col items-center gap-1">
                  <div className="w-6 h-6 border border-crystal/20 bg-crystal/5 faceted flex items-center justify-center text-crystal/40 text-[8px]">Warm</div>
               </div>
               <div className="flex flex-col items-center gap-1">
                  <div className="w-6 h-6 border border-crystal/20 bg-crystal/5 faceted flex items-center justify-center text-crystal/40 text-[8px]">Dark</div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM THIRD: AI Oracle & Finalizer (Advanced) */}
      <div className="h-1/4 p-6 grid grid-cols-3 gap-8 bg-obsidian/40">
        {/* AI Oracle Macros */}
        <div className="flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">AI Oracle Macros</div>
          <div className="flex flex-col gap-2 flex-1 justify-center">
             <button className="flex items-center justify-between px-3 py-2 bg-gold/5 border border-gold/20 faceted group hover:bg-gold/10">
                <span className="text-[10px] uppercase tracking-widest text-gold">Ascension</span>
                <Sparkles size={12} className="text-gold group-hover:animate-pulse" />
             </button>
             <button className="flex items-center justify-between px-3 py-2 bg-crystal/5 border border-crystal/10 faceted group hover:border-crystal/30">
                <span className="text-[10px] uppercase tracking-widest text-crystal/40">Obsidian Punch</span>
                <Sparkles size={12} className="text-crystal/20" />
             </button>
          </div>
        </div>

        {/* Metering Section */}
        <div className="flex flex-col gap-4 border-x border-crystal/5 px-8">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Spectral Balance</div>
          <div className="flex-1 flex items-end gap-1 pb-2">
             {[...Array(24)].map((_, i) => (
               <div 
                 key={i} 
                 className="flex-1 bg-gold/20 border-t border-gold/40" 
                 style={{ height: `${30 + Math.sin(i * 0.5) * 40 + Math.random() * 20}%` }}
               />
             ))}
          </div>
        </div>

        {/* Final Output Ceiling */}
        <div className="flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Final Imprint</div>
          <div className="flex-1 flex flex-col justify-center gap-4">
            <div className="flex justify-around">
              <MythKnob label="Ceiling" value={-0.1} min={-12} max={0} className="scale-75" />
              <MythKnob label="Release" value={250} min={10} max={1000} className="scale-75" />
            </div>
            <div className="flex items-center justify-center gap-2 text-[8px] text-gold/40 uppercase tracking-[0.3em]">
               <div className="w-1 h-1 bg-gold rounded-full" />
               True Peak Limiting Active
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
