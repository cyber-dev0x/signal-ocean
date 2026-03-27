'use client';

import { motion } from 'framer-motion';

interface Props {
  onCreateSignal: () => void;
  signalCount: number;
}

export default function OceanNav({ onCreateSignal, signalCount }: Props) {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 py-4"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      style={{
        background: 'linear-gradient(to bottom, rgba(2,11,24,0.9) 0%, transparent 100%)',
      }}
    >
      {/* Logo */}
      <div className="flex items-center gap-2.5">
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center"
          style={{
            background: 'radial-gradient(circle, rgba(0,212,255,0.4), rgba(0,212,255,0.1))',
            border: '1px solid rgba(0,212,255,0.4)',
            boxShadow: '0 0 12px rgba(0,212,255,0.3)',
          }}
        >
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: '#00d4ff', boxShadow: '0 0 6px #00d4ff' }}
          />
        </div>
        <span className="text-white font-semibold text-sm tracking-wide">Signal Ocean</span>
      </div>

      {/* Center stats */}
      <div className="hidden md:flex items-center gap-1 text-xs text-slate-600">
        <span className="text-slate-400">{signalCount}</span>
        <span>signals active</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onCreateSignal}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all hover:scale-105 active:scale-98"
          style={{
            background: 'rgba(0,212,255,0.1)',
            border: '1px solid rgba(0,212,255,0.25)',
            color: '#00d4ff',
          }}
        >
          <span style={{ fontSize: 14 }}>+</span>
          <span>Release signal</span>
        </button>
      </div>
    </motion.nav>
  );
}
