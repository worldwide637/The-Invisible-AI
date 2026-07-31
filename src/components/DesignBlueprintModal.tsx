import React from 'react';
import { SECTION_BLUEPRINTS } from '../data/scentData';
import { X, Layers, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

interface DesignBlueprintModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignBlueprintModal: React.FC<DesignBlueprintModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0B0D]/90 backdrop-blur-md animate-fade-in">
      <div className="bg-[#15171B] border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-[#0F1115]">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-xl text-[#22c55e]">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white tracking-tight">
                D.E.C.O.D.E. Conversion Design Blueprint
              </h2>
              <p className="text-xs text-slate-400">
                Architectural breakdown of the 10-section mobile-first bridge page layout & psychological triggers
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-[#15171B] hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4 custom-scrollbar">
          <div className="bg-[#0F1115] border border-[#d4af37]/30 p-3.5 rounded-xl text-xs text-slate-300 flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#d4af37] block mb-0.5">Target Audience Profile (Nigeria / West Africa):</span>
              Freelancers using data/light on smartphones writing Romance, Werewolf, and Mafia for USD platforms (GoodNovel, WebNovel, MegaNovel). Primary obstacle: Rejections due to robotic AI rhythm and moralizing scene summaries.
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3.5">
            {SECTION_BLUEPRINTS.map(bp => (
              <div
                key={bp.num}
                className="bg-[#0F1115] p-4 rounded-xl border border-slate-800 hover:border-[#22c55e]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono font-bold text-[#22c55e] bg-[#15171B] px-2 py-0.5 rounded border border-[#22c55e]/30">
                      {bp.num}
                    </span>
                    <span className="text-[11px] text-slate-400 font-semibold">{bp.subtitle}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1.5">{bp.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed mb-3">
                    {bp.objective}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-1">
                  {bp.triggers.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] bg-[#15171B] text-slate-300 border border-slate-800 px-2 py-0.5 rounded-full"
                    >
                      ✓ {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#0F1115] flex justify-between items-center text-xs text-slate-400">
          <span>100% Mobile-First Responsive Design • Zero Corporate Fluff</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#22c55e] text-slate-950 font-bold rounded-xl hover:bg-[#1eb054] transition-all cursor-pointer shadow-[0_0_10px_rgba(34,197,94,0.3)]"
          >
            Close Blueprint View
          </button>
        </div>
      </div>
    </div>
  );
};
