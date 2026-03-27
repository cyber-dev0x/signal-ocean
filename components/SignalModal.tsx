'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Signal } from '@/lib/types';
import { getRelatedSignals, getStatusLabel, getStatusColor, MOCK_SIGNALS } from '@/lib/signals';
import MomentumGraph from './MomentumGraph';

interface Props {
  signal: Signal | null;
  onClose: () => void;
  onNavigate: (signal: Signal) => void;
}

export default function SignalModal({ signal, onClose, onNavigate }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {signal && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40"
            style={{ background: 'rgba(2, 11, 24, 0.7)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed right-0 top-0 h-full z-50 overflow-y-auto"
            style={{
              width: 'min(480px, 100vw)',
              background: 'rgba(4, 20, 40, 0.97)',
              borderLeft: `1px solid ${signal.color}20`,
              boxShadow: `-20px 0 60px ${signal.color}10`,
            }}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 p-6 pb-4"
              style={{
                background: 'rgba(4, 20, 40, 0.98)',
                borderBottom: `1px solid ${signal.color}15`,
              }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: signal.color, boxShadow: `0 0 8px ${signal.color}` }}
                    />
                    <span
                      className="text-xs font-medium px-2 py-0.5 rounded-full"
                      style={{
                        background: `${getStatusColor(signal.status)}20`,
                        color: getStatusColor(signal.status),
                        border: `1px solid ${getStatusColor(signal.status)}30`,
                      }}
                    >
                      {getStatusLabel(signal.status)}
                    </span>
                    <span className="text-xs text-slate-600">{signal.category}</span>
                  </div>
                  <h2 className="text-xl font-bold text-white leading-tight">{signal.name}</h2>
                </div>
                <button
                  onClick={onClose}
                  className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-white transition-colors"
                  style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Description */}
              <p className="text-slate-300 text-sm leading-relaxed">{signal.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {signal.tags.map(tag => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 rounded-full"
                    style={{
                      background: `${signal.color}10`,
                      color: `${signal.color}cc`,
                      border: `1px solid ${signal.color}20`,
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Energy', value: `${signal.energy}%`, color: signal.color },
                  { label: 'Participants', value: signal.participants.toLocaleString(), color: '#94a3b8' },
                  { label: 'Momentum', value: `${signal.momentum > 0 ? '+' : ''}${signal.momentum}`, color: signal.momentum >= 0 ? '#10b981' : '#ef4444' },
                ].map(stat => (
                  <div
                    key={stat.label}
                    className="rounded-xl p-3 text-center"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <div className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Momentum graph */}
              <div>
                <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Momentum over 30 days</h3>
                <div
                  className="rounded-xl overflow-hidden p-3"
                  style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}
                >
                  <MomentumGraph signal={signal} height={100} />
                </div>
              </div>

              {/* Energy bar */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider">Signal Energy</h3>
                  <span className="text-xs" style={{ color: signal.color }}>{signal.energy}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: `linear-gradient(to right, ${signal.color}80, ${signal.color})`,
                      boxShadow: `0 0 8px ${signal.color}60`,
                    }}
                    initial={{ width: 0 }}
                    animate={{ width: `${signal.energy}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Creator */}
              <div className="flex items-center gap-3 py-3 border-t border-slate-800">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: `${signal.color}20`, color: signal.color, border: `1px solid ${signal.color}30` }}
                >
                  {signal.creator.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="text-xs text-slate-400">Launched by</div>
                  <div className="text-sm text-slate-200">{signal.creator}</div>
                </div>
                <div className="ml-auto text-xs text-slate-600">
                  {new Date(signal.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              </div>

              {/* Related signals */}
              {signal.relatedSignals.length > 0 && (
                <div>
                  <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3">Related Signals</h3>
                  <div className="space-y-2">
                    {getRelatedSignals(signal).map(related => (
                      <button
                        key={related.id}
                        onClick={() => onNavigate(related)}
                        className="w-full text-left rounded-xl p-3 transition-all hover:scale-[1.01]"
                        style={{
                          background: `${related.color}08`,
                          border: `1px solid ${related.color}20`,
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className="w-2 h-2 rounded-full flex-shrink-0"
                            style={{ background: related.color }}
                          />
                          <span className="text-sm text-slate-200 font-medium">{related.name}</span>
                          <span className="ml-auto text-xs" style={{ color: related.color }}>
                            {getStatusLabel(related.status)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2 pl-4">{related.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Participate button */}
              <button
                className="w-full py-3 rounded-xl font-medium text-sm transition-all hover:scale-[1.02] active:scale-[0.99]"
                style={{
                  background: `linear-gradient(135deg, ${signal.color}30, ${signal.color}15)`,
                  border: `1px solid ${signal.color}50`,
                  color: signal.color,
                  boxShadow: `0 4px 20px ${signal.color}20`,
                }}
              >
                Participate in this signal
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
