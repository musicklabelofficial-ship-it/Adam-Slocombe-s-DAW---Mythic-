import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';

interface KnobProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange?: (val: number) => void;
  className?: string;
  glyph?: string;
}

export const MythKnob: React.FC<KnobProps> = ({ label, value, min = 0, max = 100, onChange, className, glyph }) => {
  const percentage = ((value - min) / (max - min)) * 100;
  const rotation = (percentage / 100) * 270 - 135;

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative w-16 h-16 group cursor-pointer">
        {/* Outer faceted ring */}
        <div className="absolute inset-0 rounded-full border border-gold/20 group-hover:border-gold/50 transition-colors" />
        
        {/* Rotating faceted core */}
        <motion.div 
          style={{ rotate: rotation }}
          className="absolute inset-2 bg-obsidian border border-gold/40 faceted flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.2)]"
        >
          <div className="w-1 h-4 bg-gold absolute top-0 left-1/2 -translate-x-1/2 rounded-full shadow-[0_0_5px_#D4AF37]" />
          {glyph && <span className="text-gold/60 font-mono text-xs">{glyph}</span>}
        </motion.div>

        {/* Value readout on hover */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-obsidian border border-gold/30 px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap z-10">
          {value.toFixed(1)}
        </div>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-crystal/60 font-medium">{label}</span>
    </div>
  );
};

export const GlyphButton: React.FC<{ label: string; active?: boolean; onClick?: () => void; glyph?: string }> = ({ label, active, onClick, glyph }) => (
  <button 
    onClick={onClick}
    className={cn(
      "px-4 py-2 faceted border transition-all duration-300 flex flex-col items-center gap-1 min-w-[80px]",
      active 
        ? "bg-gold/20 border-gold text-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]" 
        : "bg-obsidian border-crystal/10 text-crystal/40 hover:border-crystal/30 hover:text-crystal/70"
    )}
  >
    {glyph && <span className="text-lg font-mono">{glyph}</span>}
    <span className="text-[9px] uppercase tracking-[0.2em] font-bold">{label}</span>
  </button>
);
