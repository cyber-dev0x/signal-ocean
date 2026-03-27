'use client';

import { motion } from 'framer-motion';
import { SignalStatus } from '@/lib/types';

const STATUSES: { value: SignalStatus | 'all'; label: string; color: string }[] = [
  { value: 'all', label: 'All', color: '#94a3b8' },
  { value: 'emerging', label: 'Emerging', color: '#f59e0b' },
  { value: 'rising', label: 'Rising', color: '#00d4ff' },
  { value: 'dominant', label: 'Dominant', color: '#7c3aed' },
  { value: 'fading', label: 'Fading', color: '#6b7280' },
  { value: 'dormant', label: 'Dormant', color: '#374151' },
];

interface Props {
  active: SignalStatus | 'all';
  onChange: (v: SignalStatus | 'all') => void;
}

export default function FilterBar({ active, onChange }: Props) {
  return (
    <motion.div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-2 rounded-full"
      style={{
        background: 'rgba(4, 20, 40, 0.9)',
        border: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      {STATUSES.map(s => (
        <button
          key={s.value}
          onClick={() => onChange(s.value)}
          className="relative px-3 py-1.5 rounded-full text-xs font-medium transition-all"
          style={{
            color: active === s.value ? s.color : '#475569',
          }}
        >
          {active === s.value && (
            <motion.div
              layoutId="filter-pill"
              className="absolute inset-0 rounded-full"
              style={{
                background: `${s.color}15`,
                border: `1px solid ${s.color}30`,
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
            />
          )}
          <span className="relative">{s.label}</span>
        </button>
      ))}
    </motion.div>
  );
}
