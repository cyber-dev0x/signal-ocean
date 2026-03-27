'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Signal } from '@/lib/types';
import { getStatusLabel } from '@/lib/signals';

interface Props {
  signal: Signal;
  onClick: (signal: Signal) => void;
}

const SIZE_MAP = {
  1: { bubble: 56, font: 9, ring: 72 },
  2: { bubble: 72, font: 10, ring: 92 },
  3: { bubble: 96, font: 11, ring: 120 },
  4: { bubble: 124, font: 12, ring: 152 },
  5: { bubble: 156, font: 13, ring: 188 },
};

export default function SignalBubble({ signal, onClick }: Props) {
  const [hovered, setHovered] = useState(false);
  const dims = SIZE_MAP[signal.size as keyof typeof SIZE_MAP] || SIZE_MAP[3];

  const driftDuration = 8 + (signal.size * 2) + (parseInt(signal.id.slice(-2), 16) % 6);
  const driftX = 10 + (parseInt(signal.id.slice(-3, -1), 16) % 20);
  const driftY = 8 + (parseInt(signal.id.slice(-4, -2), 16) % 16);

  return (
    <div
      className="absolute"
      style={{
        left: `${signal.x}%`,
        top: `${signal.y}%`,
        transform: 'translate(-50%, -50%)',
        zIndex: hovered ? 20 : 10,
      }}
    >
      {/* Drift animation wrapper */}
      <motion.div
        animate={{
          x: [0, driftX, -driftX * 0.5, driftX * 0.3, 0],
          y: [0, -driftY, driftY * 0.6, -driftY * 0.4, 0],
        }}
        transition={{
          duration: driftDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          times: [0, 0.3, 0.55, 0.8, 1],
        }}
      >
        {/* Outer ripple ring */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute rounded-full"
              style={{
                width: dims.ring,
                height: dims.ring,
                top: (dims.bubble - dims.ring) / 2,
                left: (dims.bubble - dims.ring) / 2,
                border: `1px solid ${signal.color}`,
              }}
              initial={{ scale: 0.8, opacity: 0.6 }}
              animate={{ scale: 1.4, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2, repeat: Infinity }}
            />
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: dims.bubble + 16,
            height: dims.bubble + 16,
            top: -8,
            left: -8,
            border: `1px solid ${signal.color}40`,
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.1, 0.4] }}
          transition={{ duration: 3 + signal.size, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Main bubble */}
        <motion.button
          className="relative rounded-full flex items-center justify-center cursor-pointer focus:outline-none"
          style={{
            width: dims.bubble,
            height: dims.bubble,
            background: `radial-gradient(circle at 35% 35%, ${signal.color}50, ${signal.color}15 50%, ${signal.color}08)`,
            border: `1px solid ${signal.color}60`,
            boxShadow: hovered
              ? `0 0 30px ${signal.color}60, 0 0 60px ${signal.color}30, inset 0 0 20px ${signal.color}20`
              : `0 0 15px ${signal.color}30, inset 0 0 10px ${signal.color}10`,
          }}
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          onClick={() => onClick(signal)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {/* Inner glow */}
          <div
            className="absolute inset-2 rounded-full"
            style={{
              background: `radial-gradient(circle at 40% 30%, ${signal.color}25, transparent 70%)`,
            }}
          />

          {/* Signal name */}
          <span
            className="relative z-10 text-center font-medium leading-tight px-2"
            style={{
              fontSize: dims.font,
              color: signal.color,
              textShadow: `0 0 8px ${signal.color}80`,
              maxWidth: dims.bubble - 12,
              wordBreak: 'break-word',
            }}
          >
            {signal.name.length > 18 ? signal.name.slice(0, 16) + '…' : signal.name}
          </span>

          {/* Energy indicator */}
          <div
            className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full"
            style={{
              width: Math.max(12, dims.bubble * 0.5),
              height: 2,
              background: `linear-gradient(to right, ${signal.color}20, ${signal.color}80 ${signal.energy}%, ${signal.color}15 ${signal.energy}%)`,
            }}
          />
        </motion.button>

        {/* Hover tooltip */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute pointer-events-none ocean-blur rounded-xl p-3 z-30"
              style={{
                width: 220,
                left: dims.bubble / 2 + 8,
                top: -8,
                background: 'rgba(2, 11, 24, 0.9)',
                border: `1px solid ${signal.color}30`,
                boxShadow: `0 0 20px ${signal.color}20`,
              }}
              initial={{ opacity: 0, x: -8, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -4, scale: 0.97 }}
              transition={{ duration: 0.15 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: signal.color, boxShadow: `0 0 6px ${signal.color}` }}
                />
                <span className="text-xs font-semibold" style={{ color: signal.color }}>
                  {getStatusLabel(signal.status)}
                </span>
                <span className="text-xs text-slate-500 ml-auto">{signal.category}</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                {signal.description}
              </p>
              <div className="flex items-center gap-3 mt-2 pt-2 border-t border-slate-800">
                <span className="text-xs text-slate-500">
                  <span className="text-slate-300">{signal.participants.toLocaleString()}</span> participants
                </span>
                <span className="text-xs text-slate-500">
                  Energy <span style={{ color: signal.color }}>{signal.energy}%</span>
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
