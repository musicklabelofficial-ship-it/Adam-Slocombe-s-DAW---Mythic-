import React from 'react';
import { motion } from 'motion/react';
import { Brain, Sparkles, Layout, Eye, Zap } from 'lucide-react';
import { cn } from '../lib/utils';
import { generateVisualAsset, VISUAL_PROMPTS, VisualPackage } from '../services/assetService';

interface AIBrainProps {
  mode: 'ARCHITECT' | 'ALCHEMIST' | 'ORACLE';
  visualPackage: VisualPackage;
}

export const AIBrain: React.FC<AIBrainProps> = ({ mode, visualPackage }) => {
  const [visualization, setVisualization] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchViz = async () => {
      const prompt = VISUAL_PROMPTS[visualPackage].brain[mode];
      const image = await generateVisualAsset(prompt);
      if (image) setVisualization(image);
    };
    fetchViz();
  }, [mode, visualPackage]);

  const getIcon = () => {
    switch (mode) {
      case 'ARCHITECT': return <Layout size={20} />;
      case 'ALCHEMIST': return <Sparkles size={20} />;
      case 'ORACLE': return <Eye size={20} />;
    }
  };

  const getColor = () => {
    switch (mode) {
      case 'ARCHITECT': return 'text-blue-400';
      case 'ALCHEMIST': return 'text-gold-500';
      case 'ORACLE': return 'text-purple-400';
    }
  };

  const getDescription = () => {
    switch (mode) {
      case 'ARCHITECT': return 'Arrangement, Structure, Workflow';
      case 'ALCHEMIST': return 'Sound Design, Synthesis, Transformation';
      case 'ORACLE': return 'Mastering, Loudness, Final Polish';
    }
  };

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xl flex flex-col h-full">
      <div className="flex items-center gap-3 mb-6">
        <div className={cn("p-2 rounded-lg bg-white/5 border border-white/10", getColor())}>
          {getIcon()}
        </div>
        <div>
          <h3 className="text-xs font-mono uppercase tracking-[0.2em] opacity-50">AI {mode}</h3>
          <p className="text-[10px] opacity-30">{getDescription()}</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-6">
        <div className="relative h-32 flex items-center justify-center overflow-hidden rounded-xl">
          {visualization ? (
            <motion.img 
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 0.4, scale: 1 }}
              src={visualization} 
              alt="AI Visualization" 
              className="absolute inset-0 w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <motion.div 
              className={cn("absolute inset-0 blur-3xl opacity-20 rounded-full", mode === 'ARCHITECT' ? 'bg-blue-500' : mode === 'ALCHEMIST' ? 'bg-gold-500' : 'bg-purple-500')}
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          )}
          <Brain size={48} className={cn("relative z-10 opacity-60", getColor())} />
          
          {/* Neural connections visualization */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <motion.circle 
              cx="50%" cy="50%" r="40" 
              fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4"
              className={getColor()}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
          </svg>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center text-[10px] uppercase tracking-wider opacity-50">
            <span>Cognitive Load</span>
            <span>14%</span>
          </div>
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-white/20 w-[14%]" />
          </div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-white/5">
        <button className="w-full py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] uppercase tracking-widest hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
          <Zap size={12} />
          Summon {mode}
        </button>
      </div>
    </div>
  );
};
