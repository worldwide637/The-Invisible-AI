import React from 'react';
import { ArrowRight, Lock, Zap, Sparkles } from 'lucide-react';

interface StickyMobileCtaProps {
  onOpenCheckout: () => void;
}

export const StickyMobileCta: React.FC<StickyMobileCtaProps> = ({ onOpenCheckout }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3 bg-[#0A0B0D]/95 border-t border-[#22c55e]/40 backdrop-blur-md shadow-2xl md:hidden">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="flex flex-col">
          <span className="text-[10px] font-mono text-[#22c55e] uppercase font-bold tracking-wider flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#22c55e]" /> DOM ACCOUNT EARNINGS
          </span>
          <span className="text-sm font-black text-white">
            ₦9,800 <span className="text-xs text-slate-400 font-normal">/ $10 USD</span>
          </span>
        </div>

        <button
          onClick={onOpenCheckout}
          className="flex-1 py-3 px-4 bg-[#22c55e] hover:bg-[#1eb054] text-slate-950 font-black text-xs rounded-xl transition-all shadow-[0_0_15px_rgba(34,197,94,0.35)] flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 uppercase tracking-tight"
        >
          <span>Get Playbook Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
