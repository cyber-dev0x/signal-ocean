'use client';

import { useMemo } from 'react';
import { Signal } from '@/lib/types';

interface Props {
  signal: Signal;
  height?: number;
}

export default function MomentumGraph({ signal, height = 80 }: Props) {
  const { path, area, midY, width } = useMemo(() => {
    const data = signal.momentumHistory;
    const w = 400;
    const h = height;
    const padding = 4;

    const values = data.map(d => d.value);
    const min = Math.min(...values, -100);
    const max = Math.max(...values, 100);
    const range = max - min;

    const toX = (i: number) => padding + (i / (data.length - 1)) * (w - padding * 2);
    const toY = (v: number) => h - padding - ((v - min) / range) * (h - padding * 2);
    const zero = toY(0);

    const pts = data.map((d, i) => `${toX(i)},${toY(d.value)}`);
    const linePath = `M ${pts.join(' L ')}`;
    const areaPath = `M ${toX(0)},${zero} L ${pts.join(' L ')} L ${toX(data.length - 1)},${zero} Z`;

    return { path: linePath, area: areaPath, midY: zero, width: w };
  }, [signal, height]);

  const isPositive = signal.momentum >= 0;

  return (
    <div className="relative w-full overflow-hidden rounded-lg" style={{ height }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id={`grad-${signal.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={signal.color} stopOpacity="0.4" />
            <stop offset="100%" stopColor={signal.color} stopOpacity="0" />
          </linearGradient>
          <filter id={`glow-${signal.id}`}>
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Zero line */}
        <line
          x1="0" y1={midY} x2={width} y2={midY}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {/* Area fill */}
        <path
          d={area}
          fill={`url(#grad-${signal.id})`}
        />

        {/* Line */}
        <path
          d={path}
          fill="none"
          stroke={signal.color}
          strokeWidth="1.5"
          filter={`url(#glow-${signal.id})`}
        />

        {/* End dot */}
        {signal.momentumHistory.length > 0 && (() => {
          const last = signal.momentumHistory[signal.momentumHistory.length - 1];
          const values = signal.momentumHistory.map(d => d.value);
          const min = Math.min(...values, -100);
          const max = Math.max(...values, 100);
          const range = max - min;
          const lx = width - 4;
          const ly = height - 4 - ((last.value - min) / range) * (height - 8);
          return (
            <circle cx={lx} cy={ly} r="3" fill={signal.color} filter={`url(#glow-${signal.id})`} />
          );
        })()}
      </svg>

      <div className="absolute bottom-1 right-2 flex items-center gap-1">
        <span className="text-xs" style={{ color: isPositive ? '#10b981' : '#ef4444' }}>
          {isPositive ? '↑' : '↓'} {Math.abs(signal.momentum)}
        </span>
      </div>
    </div>
  );
}
