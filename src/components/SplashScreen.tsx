import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { generateVisualAsset, VISUAL_PROMPTS, VisualPackage } from '../services/assetService';

export const SplashScreen: React.FC<{ onComplete: () => void; visualPackage: VisualPackage }> = ({ onComplete, visualPackage }) => {
  const [splashImage, setSplashImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAsset = async () => {
      const prompt = VISUAL_PROMPTS[visualPackage].splash;
      const image = await generateVisualAsset(prompt);
      if (image) {
        setSplashImage(image);
      }
      setLoading(false);
      
      // Auto-complete after some time or when image is ready
      setTimeout(() => {
        onComplete();
      }, 5000);
    };

    fetchAsset();
  }, [onComplete, visualPackage]);

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black flex items-center justify-center overflow-hidden"
      >
        {splashImage ? (
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2 }}
            src={splashImage} 
            alt="Threeeyed OS Splash" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="flex flex-col items-center gap-8">
            <div className="w-24 h-24 border-t-2 border-gold-500 rounded-full animate-spin" />
            <span className="text-xs font-mono uppercase tracking-[0.5em] text-gold-500/50 animate-pulse">
              Initializing Myth-Tech OS...
            </span>
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-6xl font-sans font-bold tracking-[0.2em] text-white"
          >
            THREEEYED <span className="text-gold-500">OS</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-4 text-xs font-mono uppercase tracking-[0.5em] text-white/40"
          >
            The Myth-Tech AI DAW
          </motion.p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
