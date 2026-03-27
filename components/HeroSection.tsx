'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PHRASES = [
  'Ideas don\'t start big.',
  'They emerge.',
  'And only some survive.',
];

interface Props {
  onEnter: () => void;
}

export default function HeroSection({ onEnter }: Props) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [showCTA, setShowCTA] = useState(false);

  useEffect(() => {
    if (phraseIndex < PHRASES.length - 1) {
      const t = setTimeout(() => setPhraseIndex(i => i + 1), 2000);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setShowCTA(true), 1400);
      return () => clearTimeout(t);
    }
  }, [phraseIndex]);

  return (
    <div className="fixed inset-0 z-30 flex flex-col items-center justify-center">
      {/* Radial glow behind text */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(0,212,255,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative text-center px-6 max-w-2xl w-full">
        {/* Animated phrase */}
        <div className="h-20 flex items-center justify-center mb-4">
          <AnimatePresence mode="wait">
            <motion.h1
              key={phraseIndex}
              className="text-4xl md:text-5xl font-bold text-white leading-tight"
              style={{ textShadow: '0 0 40px rgba(0, 212, 255, 0.3)' }}
              initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(4px)' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              {PHRASES[phraseIndex]}
            </motion.h1>
          </AnimatePresence>
        </div>

        {/* Tagline */}
        <motion.p
          className="text-slate-500 text-base md:text-lg mb-12 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: phraseIndex >= 1 ? 1 : 0 }}
          transition={{ duration: 1 }}
        >
          Don&apos;t launch tokens. Release signals.
        </motion.p>

        {/* CTA */}
        <AnimatePresence>
          {showCTA && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <button
                onClick={onEnter}
                className="group relative px-10 py-4 rounded-full text-base font-medium overflow-hidden transition-transform hover:scale-105 active:scale-98"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(0, 212, 255, 0.4)',
                  color: '#00d4ff',
                }}
              >
                {/* Hover fill */}
                <motion.div
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'rgba(0, 212, 255, 0.08)' }}
                />
                <span className="relative">Enter the ocean</span>

                {/* Ripple */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ border: '1px solid rgba(0, 212, 255, 0.3)' }}
                  animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                />
              </button>

              <p className="text-slate-700 text-xs mt-6">
                {(1847 + 3241 + 612 + 2156 + 987 + 1432 + 421 + 234 + 1876 + 803).toLocaleString()} signals tracked
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
