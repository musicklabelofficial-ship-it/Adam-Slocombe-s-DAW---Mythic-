import React from 'react';
import { motion } from 'motion/react';
import { MythKnob, GlyphButton } from './Controls';
import { EyeOfHorusAnalyzer } from './Visualizers';
import { Mic2, Sparkles, Activity, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

export const Voxcelis: React.FC = () => {
  const [activeMask, setActiveMask] = React.useState<'Whisper' | 'Oracle' | 'Divine Body'>('Oracle');

  return (
    <div className="flex flex-col h-full">
      {/* TOP THIRD: Identity & Mode (Macro) */}
      <div className="h-1/4 p-6 flex flex-col gap-4 border-b border-crystal/5 bg-obsidian/20">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-light tracking-[0.3em] text-gold gold-glow">VOXCELIS</h2>
            <p className="text-[10px] text-crystal/40 uppercase tracking-widest mt-1 italic">“Give the voice its true form.”</p>
          </div>
          <div className="flex gap-2">
            <GlyphButton label="Whisper" active={activeMask === 'Whisper'} onClick={() => setActiveMask('Whisper')} glyph="𓁶" />
            <GlyphButton label="Oracle" active={activeMask === 'Oracle'} onClick={() => setActiveMask('Oracle')} glyph="𓁴" />
            <GlyphButton label="Radiant" glyph="𓋹" />
            <GlyphButton label="Divine Body" active={activeMask === 'Divine Body'} onClick={() => setActiveMask('Divine Body')} glyph="𓀠" />
          </div>
        </div>
        
        <div className="flex-1 flex items-center justify-between z-10">
           <div className="flex flex-col gap-1">
              <span className="text-[8px] uppercase tracking-widest text-crystal/20">Input Level</span>
              <div className="w-48 h-1 bg-obsidian border border-crystal/5 rounded-full overflow-hidden">
                <motion.div className="h-full bg-gold/40" initial={{ width: '0%' }} animate={{ width: '55%' }} />
              </div>
           </div>
           <div className="text-center">
              <div className="text-[10px] text-gold uppercase tracking-[0.5em] mb-1">Active Mask</div>
              <div className="text-lg font-mono text-crystal tracking-widest">{activeMask.toUpperCase()}</div>
           </div>
           <div className="flex flex-col gap-1 items-end">
              <span className="text-[8px] uppercase tracking-widest text-crystal/20">Output Level</span>
              <div className="w-48 h-1 bg-obsidian border border-crystal/5 rounded-full overflow-hidden">
                <motion.div className="h-full bg-gold/60" initial={{ width: '0%' }} animate={{ width: '65%' }} />
              </div>
           </div>
        </div>
      </div>

      {/* MIDDLE THIRD: Core Controls (Formant & Tri-Band) */}
      <div className="h-2/4 grid grid-cols-12 gap-px bg-crystal/5">
        {/* Domain 1: Formant & Tone */}
        <div className="col-span-3 bg-void p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <Mic2 size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Formant & Tone</span>
          </div>
          <div className="flex flex-col gap-8 flex-1 justify-center">
            <MythKnob label="Formant" value={0} min={-12} max={12} glyph="𓁿" />
            <div className="flex justify-around">
               <button className="text-[8px] text-gold border border-gold/30 px-2 py-1 faceted">Natural</button>
               <button className="text-[8px] text-crystal/20 px-2 py-1 faceted">Sculpt</button>
               <button className="text-[8px] text-crystal/20 px-2 py-1 faceted">Mythic</button>
            </div>
            <div className="flex flex-col gap-4">
               <div className="flex justify-between text-[8px] text-crystal/40 uppercase tracking-widest">
                  <span>Tone Tilt</span>
                  <span className="text-gold">Neutral</span>
               </div>
               <div className="h-1 bg-obsidian border border-crystal/5 rounded-full relative">
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-gold border border-obsidian rounded-full" />
               </div>
            </div>
          </div>
        </div>

        {/* Center: Eye of Horus Analyzer */}
        <div className="col-span-6 bg-void relative flex flex-col items-center justify-center p-4 border-x border-crystal/5">
          <div className="w-full h-full opacity-60">
            <EyeOfHorusAnalyzer />
          </div>
          <div className="absolute bottom-6 flex gap-16">
             <div className="text-center">
                <div className="text-[9px] text-gold uppercase tracking-widest mb-1">De-Nasal</div>
                <div className="text-sm font-mono text-crystal/60">-3.2dB</div>
             </div>
             <div className="text-center">
                <div className="text-[9px] text-gold uppercase tracking-widest mb-1">De-Harsh</div>
                <div className="text-sm font-mono text-crystal/60">-1.5dB</div>
             </div>
          </div>
        </div>

        {/* Domain 2: Breath / Body / Soul */}
        <div className="col-span-3 bg-void p-6 flex flex-col gap-6">
          <div className="flex items-center gap-2 border-b border-crystal/10 pb-2">
            <Activity size={14} className="text-gold" />
            <span className="text-[10px] uppercase tracking-widest font-bold">Tri-Band Essence</span>
          </div>
          <div className="flex flex-col gap-6 flex-1 justify-center">
            <div className="flex items-center gap-4">
               <MythKnob label="Breath" value={60} glyph="𓊗" className="scale-75" />
               <div className="flex-1 flex flex-col gap-2">
                  <div className="h-1 bg-crystal/5 rounded-full"><div className="w-1/2 h-full bg-gold/40" /></div>
                  <div className="flex justify-between text-[7px] text-crystal/20 uppercase"><span>Focus</span><span>Lift</span></div>
               </div>
            </div>
            <div className="flex items-center gap-4">
               <MythKnob label="Body" value={45} glyph="𓀀" className="scale-75" />
               <div className="flex-1 flex flex-col gap-2">
                  <div className="h-1 bg-crystal/5 rounded-full"><div className="w-2/3 h-full bg-gold/60" /></div>
                  <div className="flex justify-between text-[7px] text-crystal/20 uppercase"><span>Focus</span><span>Lift</span></div>
               </div>
            </div>
            <div className="flex items-center gap-4">
               <MythKnob label="Soul" value={90} glyph="𓋴" className="scale-75" />
               <div className="flex-1 flex flex-col gap-2">
                  <div className="h-1 bg-crystal/5 rounded-full"><div className="w-3/4 h-full bg-gold/80" /></div>
                  <div className="flex justify-between text-[7px] text-crystal/20 uppercase"><span>Focus</span><span>Lift</span></div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM THIRD: AI Macros & Finalizer (Advanced) */}
      <div className="h-1/4 p-6 grid grid-cols-3 gap-8 bg-obsidian/40">
        {/* AI Suggestions */}
        <div className="flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">AI Oracle Suggestions</div>
          <div className="flex flex-col gap-2 flex-1 justify-center">
             <button className="flex items-center justify-between px-3 py-2 bg-gold/5 border border-gold/20 faceted group hover:bg-gold/10">
                <span className="text-[10px] uppercase tracking-widest text-gold">Clarity</span>
                <Sparkles size={12} className="text-gold group-hover:animate-pulse" />
             </button>
             <button className="flex items-center justify-between px-3 py-2 bg-crystal/5 border border-crystal/10 faceted group hover:border-crystal/30">
                <span className="text-[10px] uppercase tracking-widest text-crystal/40">Presence</span>
                <Sparkles size={12} className="text-crystal/20" />
             </button>
             <button className="flex items-center justify-between px-3 py-2 bg-crystal/5 border border-crystal/10 faceted group hover:border-crystal/30">
                <span className="text-[10px] uppercase tracking-widest text-crystal/40">Silk</span>
                <Sparkles size={12} className="text-crystal/20" />
             </button>
          </div>
        </div>

        {/* Saturation Engine */}
        <div className="flex flex-col gap-4 border-x border-crystal/5 px-8">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Myth-Tech Saturation</div>
          <div className="flex items-center justify-around flex-1">
             <MythKnob label="Drive" value={24} className="scale-90" />
             <div className="flex flex-col gap-2">
                {['Warm', 'Neutral', 'Bright'].map(t => (
                  <div key={t} className="flex items-center gap-2">
                    <div className={cn("w-1.5 h-1.5 rounded-full", t === 'Warm' ? "bg-gold shadow-[0_0_5px_#D4AF37]" : "bg-crystal/5")} />
                    <span className="text-[8px] uppercase tracking-widest text-crystal/40">{t}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>

        {/* Output & Safety */}
        <div className="flex flex-col gap-4">
          <div className="text-[9px] uppercase tracking-widest text-gold/60 border-b border-gold/10 pb-1">Final Imprint</div>
          <div className="flex-1 flex flex-col justify-center gap-4">
            <div className="flex justify-around">
              <MythKnob label="Mix" value={100} className="scale-75" />
              <MythKnob label="Output" value={0} className="scale-75" />
            </div>
            <div className="flex items-center justify-center gap-2 text-[8px] text-gold/40 uppercase tracking-[0.3em]">
               <div className="w-1 h-1 bg-gold rounded-full" />
               Safety Limiter Engaged
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

