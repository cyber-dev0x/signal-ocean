'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['Technology', 'Culture', 'Society', 'Economics', 'Science', 'Politics', 'Environment'];

const COLORS = ['#00d4ff', '#7c3aed', '#10b981', '#f59e0b', '#06b6d4', '#8b5cf6', '#f97316', '#60a5fa'];

interface Props {
  open: boolean;
  onClose: () => void;
  onLaunch: (name: string, description: string, category: string, tags: string[]) => void;
}

export default function CreateSignalModal({ open, onClose, onLaunch }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [launched, setLaunched] = useState(false);

  const addTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      const t = tagInput.trim().replace(/^#/, '').toLowerCase();
      if (!tags.includes(t) && tags.length < 6) {
        setTags([...tags, t]);
      }
      setTagInput('');
      e.preventDefault();
    }
  };

  const handleLaunch = () => {
    if (!name.trim() || !description.trim()) return;
    setLaunched(true);
    setTimeout(() => {
      onLaunch(name, description, category, tags);
      setName('');
      setDescription('');
      setCategory(CATEGORIES[0]);
      setTags([]);
      setTagInput('');
      setLaunched(false);
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50"
            style={{ background: 'rgba(2, 11, 24, 0.85)', backdropFilter: 'blur(8px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={e => e.stopPropagation()}
          >
            <div
              className="w-full max-w-lg rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(4, 20, 40, 0.98)',
                border: '1px solid rgba(0, 212, 255, 0.15)',
                boxShadow: '0 0 60px rgba(0, 212, 255, 0.1)',
              }}
            >
              {launched ? (
                <div className="flex flex-col items-center justify-center p-16 space-y-4">
                  <motion.div
                    animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 1.2, repeat: Infinity }}
                    className="w-16 h-16 rounded-full"
                    style={{
                      background: 'radial-gradient(circle, #00d4ff40, #00d4ff08)',
                      border: '1px solid #00d4ff50',
                      boxShadow: '0 0 30px #00d4ff40',
                    }}
                  />
                  <p className="text-slate-300 text-sm">Releasing signal into the ocean…</p>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div className="p-6 pb-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-lg font-bold text-white">Release a Signal</h2>
                        <p className="text-xs text-slate-500 mt-0.5">Launch an idea into the ocean</p>
                      </div>
                      <button
                        onClick={onClose}
                        className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-white transition-colors"
                        style={{ border: '1px solid rgba(255,255,255,0.08)' }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="p-6 space-y-5">
                    {/* Name */}
                    <div>
                      <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 block">
                        Signal Name
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        placeholder="e.g. Ambient Intelligence"
                        maxLength={60}
                        className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: name ? '1px solid rgba(0, 212, 255, 0.3)' : '1px solid rgba(255,255,255,0.08)',
                        }}
                      />
                    </div>

                    {/* Description */}
                    <div>
                      <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 block">
                        What is this signal?
                      </label>
                      <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Describe the idea, trend, or narrative emerging here…"
                        rows={4}
                        maxLength={500}
                        className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none resize-none transition-colors"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: description ? '1px solid rgba(0, 212, 255, 0.3)' : '1px solid rgba(255,255,255,0.08)',
                        }}
                      />
                      <div className="text-right text-xs text-slate-700 mt-1">{description.length}/500</div>
                    </div>

                    {/* Category */}
                    <div>
                      <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 block">
                        Category
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {CATEGORIES.map(cat => (
                          <button
                            key={cat}
                            onClick={() => setCategory(cat)}
                            className="text-xs px-3 py-1.5 rounded-full transition-all"
                            style={{
                              background: category === cat ? 'rgba(0, 212, 255, 0.2)' : 'rgba(255,255,255,0.04)',
                              border: category === cat ? '1px solid rgba(0, 212, 255, 0.5)' : '1px solid rgba(255,255,255,0.08)',
                              color: category === cat ? '#00d4ff' : '#64748b',
                            }}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Tags */}
                    <div>
                      <label className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2 block">
                        Tags (press Enter to add)
                      </label>
                      <input
                        type="text"
                        value={tagInput}
                        onChange={e => setTagInput(e.target.value)}
                        onKeyDown={addTag}
                        placeholder="#add a tag"
                        className="w-full rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none transition-colors"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.08)',
                        }}
                      />
                      {tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {tags.map(tag => (
                            <span
                              key={tag}
                              className="text-xs px-2 py-1 rounded-full flex items-center gap-1"
                              style={{ background: 'rgba(0,212,255,0.1)', color: '#00d4ffcc', border: '1px solid rgba(0,212,255,0.2)' }}
                            >
                              #{tag}
                              <button
                                onClick={() => setTags(tags.filter(t => t !== tag))}
                                className="hover:text-white transition-colors ml-0.5"
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Launch */}
                    <button
                      onClick={handleLaunch}
                      disabled={!name.trim() || !description.trim()}
                      className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.99]"
                      style={{
                        background: 'linear-gradient(135deg, rgba(0,212,255,0.25), rgba(0,212,255,0.1))',
                        border: '1px solid rgba(0,212,255,0.4)',
                        color: '#00d4ff',
                        boxShadow: '0 4px 20px rgba(0,212,255,0.15)',
                      }}
                    >
                      Release into the ocean →
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
