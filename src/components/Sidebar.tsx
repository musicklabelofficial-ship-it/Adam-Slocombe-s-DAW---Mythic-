import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Waves, 
  Eye, 
  Brain, 
  Clock, 
  Sun, 
  Moon,
  Circle,
  Layers,
  Music4,
  Sparkles
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Domain } from '../App';
import { VisualPackage } from '../services/assetService';

interface SidebarProps {
  activeDomain: Domain;
  setActiveDomain: (domain: Domain) => void;
  visualPackage: VisualPackage;
  setVisualPackage: (pkg: VisualPackage) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeDomain, 
  setActiveDomain, 
  visualPackage, 
  setVisualPackage,
}) => {
  const domains = [
    { id: 'SOURCE', name: 'Source', icon: Zap, glyph: '🌀' },
    { id: 'SHAPE', name: 'Shape', icon: Waves, glyph: '≋' },
    { id: 'SUMMIT', name: 'Summit', icon: Eye, glyph: '𓁹' },
    { id: 'META', name: 'Meta', icon: Brain, glyph: '𓁶' },
    { id: 'FUTURE', name: 'Future', icon: Clock, glyph: '𓋹' },
  ];

  return (
    <nav className="w-20 border-r border-white/10 bg-black/40 backdrop-blur-3xl flex flex-col items-center py-8 gap-10 z-50">
      <div className="flex flex-col items-center gap-6">
        {domains.map((domain) => (
          <button
            key={domain.id}
            onClick={() => setActiveDomain(domain.id as Domain)}
            className={cn(
              "group relative w-12 h-12 flex items-center justify-center transition-all duration-500",
              activeDomain === domain.id ? "text-gold-500" : "text-white/20 hover:text-white/60"
            )}
          >
            {activeDomain === domain.id && (
              <motion.div 
                layoutId="nav-active"
                className="absolute inset-0 bg-white/5 border border-white/10 rounded-xl"
              />
            )}
            <domain.icon size={20} className="z-10" />
            <div className="absolute left-full ml-4 px-2 py-1 bg-black border border-white/10 text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 whitespace-nowrap rounded">
              {domain.name}
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-auto flex flex-col gap-6 pb-4">
        <button className="text-white/20 hover:text-gold-500 transition-colors"><Layers size={18} /></button>
        <button className="text-white/20 hover:text-gold-500 transition-colors"><Music4 size={18} /></button>
      </div>
    </nav>
  );
};
