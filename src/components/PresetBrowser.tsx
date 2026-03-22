import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Save, Trash2, X, FolderOpen, Star, Clock } from 'lucide-react';
import { Preset, PluginType } from '../types/presets';
import { DEFAULT_PRESETS } from '../constants/presets';
import { cn } from '../lib/utils';

interface PresetBrowserProps {
  isOpen: boolean;
  onClose: () => void;
  activePlugin: PluginType;
  onLoadPreset: (preset: Preset) => void;
}

export const PresetBrowser: React.FC<PresetBrowserProps> = ({ isOpen, onClose, activePlugin, onLoadPreset }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [customPresets, setCustomPresets] = useState<Preset[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    const saved = localStorage.getItem('3id_custom_presets');
    if (saved) {
      setCustomPresets(JSON.parse(saved));
    }
  }, []);

  const allPresets = [...DEFAULT_PRESETS, ...customPresets].filter(p => p.plugin === activePlugin);
  const categories = ['All', ...Array.from(new Set(allPresets.map(p => p.category)))];

  const filteredPresets = allPresets.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSaveCurrent = () => {
    const name = prompt('Enter preset name:');
    if (!name) return;

    const newPreset: Preset = {
      id: `custom-${Date.now()}`,
      name,
      plugin: activePlugin,
      category: 'User',
      params: {}, // In a real app, we'd pull current state
      isCustom: true,
      glyph: '𓊖'
    };

    const updated = [...customPresets, newPreset];
    setCustomPresets(updated);
    localStorage.setItem('3id_custom_presets', JSON.stringify(updated));
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = customPresets.filter(p => p.id !== id);
    setCustomPresets(updated);
    localStorage.setItem('3id_custom_presets', JSON.stringify(updated));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-void/80 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-96 bg-obsidian border-l border-gold/30 z-[101] flex flex-col shadow-[-20px_0_50px_rgba(0,0,0,0.5)]"
          >
            {/* Header */}
            <div className="p-6 border-b border-gold/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FolderOpen className="text-gold" size={20} />
                <h3 className="text-lg font-light tracking-[0.2em] text-gold uppercase">Preset Oracle</h3>
              </div>
              <button onClick={onClose} className="text-crystal/40 hover:text-gold transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Search & Actions */}
            <div className="p-4 flex flex-col gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-crystal/20" size={16} />
                <input 
                  type="text"
                  placeholder="Search Glyphs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-void border border-crystal/10 rounded-sm py-2 pl-10 pr-4 text-xs font-mono text-crystal focus:border-gold/50 outline-none transition-colors"
                />
              </div>
              <button 
                onClick={handleSaveCurrent}
                className="w-full flex items-center justify-center gap-2 py-2 bg-gold/10 border border-gold/40 text-gold text-[10px] uppercase tracking-widest hover:bg-gold/20 transition-colors faceted"
              >
                <Save size={14} />
                Imprint Current State
              </button>
            </div>

            {/* Categories */}
            <div className="px-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-3 py-1 rounded-full text-[9px] uppercase tracking-widest whitespace-nowrap border transition-all",
                    activeCategory === cat 
                      ? "bg-gold text-void border-gold font-bold" 
                      : "bg-void text-crystal/40 border-crystal/10 hover:border-gold/30"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Preset List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
              {filteredPresets.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-crystal/10 gap-4">
                  <Star size={48} className="opacity-5" />
                  <p className="text-[10px] uppercase tracking-widest">No Glyphs Found</p>
                </div>
              ) : (
                filteredPresets.map(preset => (
                  <motion.button
                    key={preset.id}
                    whileHover={{ x: 4 }}
                    onClick={() => {
                      onLoadPreset(preset);
                      onClose();
                    }}
                    className="w-full group flex items-center justify-between p-3 bg-void/40 border border-crystal/5 hover:border-gold/40 hover:bg-gold/5 transition-all faceted text-left"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-xl font-mono text-gold/40 group-hover:text-gold transition-colors">
                        {preset.glyph || '𓊖'}
                      </span>
                      <div>
                        <div className="text-[11px] text-crystal/80 group-hover:text-gold transition-colors font-medium uppercase tracking-wider">
                          {preset.name}
                        </div>
                        <div className="text-[8px] text-crystal/30 uppercase tracking-widest">
                          {preset.category}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {preset.isCustom && (
                        <button 
                          onClick={(e) => handleDelete(preset.id, e)}
                          className="opacity-0 group-hover:opacity-100 p-1.5 text-red-900/40 hover:text-red-500 transition-all"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                      <Clock size={12} className="text-crystal/10" />
                    </div>
                  </motion.button>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gold/10 bg-void/50">
              <div className="flex justify-between text-[8px] uppercase tracking-[0.2em] text-crystal/20">
                <span>Total Glyphs: {filteredPresets.length}</span>
                <span>Plugin: {activePlugin}</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
