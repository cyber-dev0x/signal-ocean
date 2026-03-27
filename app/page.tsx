'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import OceanBackground from '@/components/OceanBackground';
import HeroSection from '@/components/HeroSection';
import OceanNav from '@/components/OceanNav';
import SignalBubble from '@/components/SignalBubble';
import SignalModal from '@/components/SignalModal';
import CreateSignalModal from '@/components/CreateSignalModal';
import FilterBar from '@/components/FilterBar';
import { MOCK_SIGNALS } from '@/lib/signals';
import { Signal, SignalStatus } from '@/lib/types';

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [selectedSignal, setSelectedSignal] = useState<Signal | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [filter, setFilter] = useState<SignalStatus | 'all'>('all');
  const [signals, setSignals] = useState<Signal[]>(MOCK_SIGNALS);

  const filteredSignals = useMemo(() => {
    if (filter === 'all') return signals;
    return signals.filter(s => s.status === filter);
  }, [signals, filter]);

  const handleLaunch = (name: string, description: string, category: string, tags: string[]) => {
    const newSignal: Signal = {
      id: `sig_${Date.now()}`,
      name,
      description,
      category,
      status: 'emerging',
      energy: 15 + Math.floor(Math.random() * 20),
      momentum: 50 + Math.floor(Math.random() * 40),
      participants: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      color: ['#00d4ff', '#7c3aed', '#10b981', '#f59e0b', '#06b6d4'][Math.floor(Math.random() * 5)],
      size: 1,
      x: 15 + Math.random() * 70,
      y: 15 + Math.random() * 70,
      relatedSignals: [],
      momentumHistory: Array.from({ length: 10 }, (_, i) => ({
        timestamp: new Date(Date.now() - (10 - i) * 86400000).toISOString(),
        value: Math.floor(Math.random() * 60),
      })),
      tags,
      creator: 'you',
    };
    setSignals(prev => [...prev, newSignal]);
  };

  return (
    <main className="relative w-full min-h-screen overflow-hidden">
      <OceanBackground />

      <AnimatePresence>
        {!entered && (
          <motion.div
            key="hero"
            className="absolute inset-0 z-30"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <HeroSection onEnter={() => setEntered(true)} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {entered && (
          <motion.div
            key="ocean"
            className="absolute inset-0 z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <OceanNav
              onCreateSignal={() => setCreateOpen(true)}
              signalCount={signals.length}
            />

            {/* Signal field */}
            <div className="relative w-full h-screen">
              {filteredSignals.map((signal, i) => (
                <motion.div
                  key={signal.id}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06, type: 'spring', stiffness: 200, damping: 20 }}
                >
                  <SignalBubble
                    signal={signal}
                    onClick={setSelectedSignal}
                  />
                </motion.div>
              ))}

              {filteredSignals.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-slate-600 text-sm">No signals in this state</p>
                </div>
              )}
            </div>

            <FilterBar active={filter} onChange={setFilter} />

            {/* Footer */}
            <div className="fixed bottom-16 right-6 z-20 flex items-center gap-3 text-xs text-slate-700">
              <a
                href="https://github.com/dmitriidiagilev/signal-ocean"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-slate-400 transition-colors flex items-center gap-1"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SignalModal
        signal={selectedSignal}
        onClose={() => setSelectedSignal(null)}
        onNavigate={setSelectedSignal}
      />

      <CreateSignalModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onLaunch={handleLaunch}
      />
    </main>
  );
}
