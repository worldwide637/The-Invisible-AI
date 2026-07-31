import React, { useState } from 'react';
import { SCENT_DICTIONARY } from '../data/scentData';
import { Search, BookOpen, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';

export const ScentDictionaryPreview: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Metaphor', 'Verb', 'Summary', 'Adjective'];

  const filteredWords = SCENT_DICTIONARY.filter(item => {
    const matchesSearch =
      item.aiWord.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.humanReplacement.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="bg-[#15171B] border border-slate-800 rounded-2xl p-4 md:p-6 text-white my-8 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#d4af37] bg-[#0F1115] border border-[#d4af37]/30 px-2.5 py-1 rounded-full mb-2">
            <BookOpen className="w-3.5 h-3.5 text-[#d4af37]" />
            Bonus #1 Preview: 100+ Word Scent-Kill Dictionary
          </div>
          <h3 className="text-lg md:text-xl font-bold tracking-tight">
            Search Common AI "Smell" Words & Human Fixes
          </h3>
        </div>

        {/* Search Bar */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search AI word e.g. Delve..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full bg-[#0F1115] border border-slate-800 text-xs text-white pl-9 pr-3 py-2 rounded-xl focus:outline-none focus:border-[#d4af37]/60"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1 text-xs rounded-lg transition-all ${
              selectedCategory === cat
                ? 'bg-[#d4af37] text-slate-950 font-bold shadow-[0_0_10px_rgba(212,175,55,0.3)]'
                : 'bg-[#0F1115] text-slate-400 border border-slate-800 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Word Cards Grid */}
      <div className="grid md:grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1 custom-scrollbar">
        {filteredWords.map(word => (
          <div
            key={word.id}
            className="bg-[#0F1115] p-3.5 rounded-xl border border-slate-800 hover:border-[#d4af37]/40 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-sm font-bold text-red-400 line-through bg-red-950/40 px-2 py-0.5 rounded border border-red-900/40">
                  "{word.aiWord}"
                </span>
                <span className="text-[10px] font-mono text-slate-400 bg-[#15171B] px-2 py-0.5 rounded border border-slate-800">
                  {word.category}
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-2 leading-relaxed">
                <span className="font-semibold text-slate-300">Why Editors Reject It:</span> {word.whyItSmells}
              </p>
            </div>

            <div className="bg-[#15171B] border border-[#22c55e]/30 p-2.5 rounded-lg text-xs">
              <div className="text-[#22c55e] font-bold mb-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#22c55e]" /> Human Ghostwriter Fix:
              </div>
              <div className="text-[#22c55e]/90 font-medium mb-1">
                {word.humanReplacement}
              </div>
              <div className="text-[11px] text-slate-400 italic">
                {word.genreExample}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-400">
        <span>Showing sample of 100+ terms included in the complete Playbook package</span>
        <span className="text-[#d4af37] font-bold">100% Instant PDF Access</span>
      </div>
    </div>
  );
};
