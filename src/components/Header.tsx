import React, { useEffect, useState } from 'react';
import { 
  Eye, 
  Settings, 
  Maximize2, 
  Power,
  FolderOpen,
  User
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Domain } from '../App';
import { generateVisualAsset, VISUAL_PROMPTS, VisualPackage } from '../services/assetService';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  activeDomain: Domain;
  visualPackage: VisualPackage;
  setVisualPackage: (pkg: VisualPackage) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeDomain, visualPackage, setVisualPackage }) => {
  const [isPowerOn, setIsPowerOn] = React.useState(true);
  const [logo, setLogo] = React.useState<string | null>(null);
  const [showThemeMenu, setShowThemeMenu] = React.useState(false);

  useEffect(() => {
    const fetchLogo = async () => {
      const prompt = VISUAL_PROMPTS[visualPackage].logo;
      const image = await generateVisualAsset(prompt);
      if (image) setLogo(image);
    };
    fetchLogo();
  }, [visualPackage]);

  const themes: { id: VisualPackage; name: string }[] = [
    { id: 'CRYSTAL_ASCENSION', name: 'Crystal Ascension' },
    { id: 'OBSIDIAN_RITUAL', name: 'Obsidian Ritual' },
    { id: 'VOID_TECH', name: 'Void Tech' },
    { id: 'HYBRID_MYTH_TECH', name: 'Hybrid Myth-Tech' },
  ];

  return (
    <header className={cn(
      "h-14 border-b flex items-center justify-between px-6 z-50 backdrop-blur-3xl",
      visualPackage === 'CRYSTAL_ASCENSION' && "bg-white/80 border-slate-200",
      visualPackage === 'OBSIDIAN_RITUAL' && "bg-[#050505]/80 border-white/10",
      visualPackage === 'VOID_TECH' && "bg-black/80 border-emerald-500/20",
      visualPackage === 'HYBRID_MYTH_TECH' && "bg-[#050505]/80 border-white/10"
    )}>
      <div className="flex items-center gap-4">
        <div className={cn(
          "w-10 h-10 border flex items-center justify-center transition-all duration-500 overflow-hidden",
          visualPackage === 'CRYSTAL_ASCENSION' && "bg-slate-100 border-slate-300",
          visualPackage === 'OBSIDIAN_RITUAL' && "bg-gold-500/10 border-gold-500/40",
          visualPackage === 'VOID_TECH' && "bg-emerald-500/10 border-emerald-500/40",
          visualPackage === 'HYBRID_MYTH_TECH' && "bg-gold-500/10 border-gold-500/40"
        )}>
          {logo ? (
            <img src={logo} alt="Logo" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            <Eye className={cn(
              "transition-colors duration-500",
              visualPackage === 'CRYSTAL_ASCENSION' && "text-slate-900",
              visualPackage === 'OBSIDIAN_RITUAL' && "text-gold-500",
              visualPackage === 'VOID_TECH' && "text-emerald-500",
              visualPackage === 'HYBRID_MYTH_TECH' && "text-gold-500"
            )} size={20} />
          )}
        </div>
        <div>
          <h1 className={cn(
            "text-sm font-bold tracking-[0.4em] uppercase transition-colors duration-500",
            visualPackage === 'CRYSTAL_ASCENSION' && "text-slate-900",
            visualPackage === 'OBSIDIAN_RITUAL' && "text-gold-500",
            visualPackage === 'VOID_TECH' && "text-emerald-500",
            visualPackage === 'HYBRID_MYTH_TECH' && "text-gold-500"
          )}>Threeeyed OS</h1>
          <p className="text-[8px] opacity-40 uppercase tracking-widest">
            {activeDomain} Domain — Myth-Tech DAW v1.0
          </p>
        </div>
      </div>

      <div className="flex items-center gap-8">
         <div className="hidden md:flex items-center gap-4 bg-black/20 px-4 py-1.5 rounded-full border border-white/5">
            <div className="flex flex-col items-end">
              <span className="text-[8px] uppercase opacity-30">CPU</span>
              <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className={cn(
                  "h-full w-[12%]",
                  visualPackage === 'VOID_TECH' ? "bg-emerald-500" : "bg-gold-500"
                )} />
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[8px] uppercase opacity-30">Disk</span>
              <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className={cn(
                  "h-full w-[4%]",
                  visualPackage === 'VOID_TECH' ? "bg-emerald-500" : "bg-gold-500"
                )} />
              </div>
            </div>
         </div>
         
         <div className="flex items-center gap-2 relative">
            <button className={cn(
              "flex items-center gap-2 px-3 py-1.5 border text-[10px] uppercase tracking-widest transition-all duration-500",
              visualPackage === 'CRYSTAL_ASCENSION' && "bg-slate-100 border-slate-300 text-slate-900",
              visualPackage === 'OBSIDIAN_RITUAL' && "bg-gold-500/10 border-gold-500/30 text-gold-500 hover:bg-gold-500/20",
              visualPackage === 'VOID_TECH' && "bg-emerald-500/10 border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/20",
              visualPackage === 'HYBRID_MYTH_TECH' && "bg-gold-500/10 border-gold-500/30 text-gold-500 hover:bg-gold-500/20"
            )}>
              <FolderOpen size={14} />
              Presets
            </button>
            <div className="relative">
              <button 
                onClick={() => setShowThemeMenu(!showThemeMenu)}
                className="p-2 opacity-40 hover:opacity-100 transition-opacity"
              >
                <Settings size={16} />
              </button>
              
              <AnimatePresence>
                {showThemeMenu && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-[#1a1a1a] border border-white/10 rounded-xl shadow-2xl overflow-hidden z-[60]"
                  >
                    <div className="p-2 border-b border-white/5 bg-white/5">
                      <span className="text-[8px] uppercase tracking-widest opacity-40 px-2">Visual Direction</span>
                    </div>
                    {themes.map((theme) => (
                      <button
                        key={theme.id}
                        onClick={() => {
                          setVisualPackage(theme.id);
                          setShowThemeMenu(false);
                        }}
                        className={cn(
                          "w-full text-left px-4 py-2 text-[10px] uppercase tracking-wider hover:bg-white/5 transition-colors",
                          visualPackage === theme.id ? "text-gold-500" : "text-white/60"
                        )}
                      >
                        {theme.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <button className="p-2 opacity-40 hover:opacity-100 transition-opacity"><Maximize2 size={16} /></button>
            <button className="p-2 opacity-40 hover:opacity-100 transition-opacity"><User size={16} /></button>
            <button 
              onClick={() => setIsPowerOn(!isPowerOn)}
              className={cn(
                "p-2 transition-colors", 
                isPowerOn 
                  ? (visualPackage === 'VOID_TECH' ? "text-emerald-500" : "text-gold-500") 
                  : "text-red-900"
              )}
            >
              <Power size={18} />
            </button>
         </div>
      </div>
    </header>
  );
};
