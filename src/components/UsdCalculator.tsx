import React, { useState } from 'react';
import { Calculator, DollarSign, TrendingUp, Sparkles, AlertCircle } from 'lucide-react';

export const UsdCalculator: React.FC = () => {
  const [chaptersPerWeek, setChaptersPerWeek] = useState(10); // average 1,500 words/chapter
  const [payRatePer1k, setPayRatePer1k] = useState(1.2); // $1.20 per 1k words standard
  const nairaRate = 1500; // ₦1,500 / $1 average parallel/dom rate

  const totalWordsPerWeek = chaptersPerWeek * 1500;
  const weeklyUsd = (totalWordsPerWeek / 1000) * payRatePer1k;
  const monthlyUsd = weeklyUsd * 4;
  const monthlyNaira = monthlyUsd * nairaRate;

  return (
    <div className="bg-gradient-to-br from-[#15171B] via-[#0F1115] to-[#15171B] border border-[#22c55e]/30 rounded-2xl p-5 md:p-7 my-8 shadow-2xl relative overflow-hidden">
      <div className="absolute right-0 top-0 w-64 h-64 bg-[#22c55e]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="flex items-center gap-2 text-xs font-mono text-[#22c55e] bg-[#0F1115] border border-[#22c55e]/30 px-3 py-1 rounded-full w-fit mb-3">
        <Calculator className="w-3.5 h-3.5 text-[#22c55e]" />
        Interactive Domiciliary Account Earnings Simulator
      </div>

      <h3 className="text-xl md:text-2xl font-bold text-white mb-2 tracking-tight">
        Calculate Your Monthly USD Earnings Potential
      </h3>
      <p className="text-xs md:text-sm text-slate-400 mb-6">
        When your chapters pass human editor reviews without "AI Scent", fiction platforms pay directly in USD per 1,000 words.
      </p>

      <div className="grid md:grid-cols-2 gap-6 items-center">
        {/* Controls */}
        <div className="space-y-5 bg-[#0F1115] p-4 rounded-xl border border-slate-800">
          <div>
            <div className="flex justify-between text-xs font-bold mb-2">
              <span className="text-slate-300">Chapters Written Per Week:</span>
              <span className="text-[#22c55e] font-mono text-sm">{chaptersPerWeek} chapters ({totalWordsPerWeek.toLocaleString()} words)</span>
            </div>
            <input
              type="range"
              min={3}
              max={25}
              step={1}
              value={chaptersPerWeek}
              onChange={e => setChaptersPerWeek(Number(e.target.value))}
              className="w-full accent-[#22c55e] bg-slate-800 h-2 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 mt-1 font-mono">
              <span>3 chapters (Part-time)</span>
              <span>12 chapters (Standard)</span>
              <span>25 chapters (Full-time)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-2">
              <span className="text-slate-300">Platform Pay Rate (per 1,000 words):</span>
              <span className="text-[#22c55e] font-mono text-sm">${payRatePer1k.toFixed(2)} / 1,000 words</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: '$0.80 (Starter)', val: 0.8 },
                { label: '$1.20 (Standard)', val: 1.2 },
                { label: '$2.00 (Exclusive)', val: 2.0 }
              ].map(opt => (
                <button
                  key={opt.val}
                  onClick={() => setPayRatePer1k(opt.val)}
                  className={`py-1.5 px-2 text-[11px] font-bold rounded-lg border transition-all ${
                    payRatePer1k === opt.val
                      ? 'bg-[#22c55e] text-slate-950 border-[#22c55e] shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                      : 'bg-[#15171B] text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Card */}
        <div className="bg-[#15171B] border-2 border-[#22c55e]/40 rounded-xl p-5 text-center relative overflow-hidden shadow-lg">
          <div className="text-xs font-mono uppercase text-[#22c55e] tracking-wider mb-1">
            ESTIMATED DOM ACCOUNT BALANCE
          </div>

          <div className="my-3">
            <span className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              ${monthlyUsd.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
            </span>
            <span className="text-xs text-[#22c55e] block mt-1 font-mono font-bold">
              / Month in USD Payouts
            </span>
          </div>

          <div className="bg-[#0F1115] rounded-lg p-3 border border-slate-800 mb-3">
            <div className="text-xs text-slate-400">Naira Equivalent in Domiciliary Account</div>
            <div className="text-xl font-bold text-[#d4af37] font-mono">
              ₦{monthlyNaira.toLocaleString()} <span className="text-[10px] text-slate-400 font-normal">(@ ₦{nairaRate.toLocaleString()}/$)</span>
            </div>
          </div>

          <p className="text-[11px] text-slate-300 italic">
            "One approved Werewolf contract at $1.20/1k words covers all your data, electricity, and leaves 6-figures in your account."
          </p>
        </div>
      </div>
    </div>
  );
};
