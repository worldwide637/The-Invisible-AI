import React, { useState } from 'react';
import { SCENT_AUDIT_SAMPLES } from '../data/scentData';
import { AlertTriangle, CheckCircle2, RefreshCw, Sparkles, XCircle, ArrowRight } from 'lucide-react';

export const ScentAuditTool: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Werewolf' | 'Mafia' | 'Romance'>('Werewolf');
  const [showHumanVersion, setShowHumanVersion] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const sample = SCENT_AUDIT_SAMPLES.find(s => s.genre === activeTab) || SCENT_AUDIT_SAMPLES[0];

  const handleScrub = () => {
    setIsScrubbing(true);
    setTimeout(() => {
      setIsScrubbing(false);
      setShowHumanVersion(true);
    }, 600);
  };

  const renderHighlightedAiText = (text: string, flagged: string[]) => {
    let parts: { text: string; isFlagged: boolean }[] = [{ text, isFlagged: false }];

    flagged.forEach(word => {
      const newParts: { text: string; isFlagged: boolean }[] = [];
      parts.forEach(part => {
        if (part.isFlagged) {
          newParts.push(part);
        } else {
          const regex = new RegExp(`(${word})`, 'gi');
          const split = part.text.split(regex);
          split.forEach(s => {
            if (s.toLowerCase() === word.toLowerCase()) {
              newParts.push({ text: s, isFlagged: true });
            } else if (s.length > 0) {
              newParts.push({ text: s, isFlagged: false });
            }
          });
        }
      });
      parts = newParts;
    });

    return (
      <span>
        {parts.map((part, i) =>
          part.isFlagged ? (
            <span
              key={i}
              className="bg-red-950/80 text-red-300 border-b-2 border-red-500 font-semibold px-1 py-0.5 rounded mx-0.5"
              title="AI Scent Flagged Word"
            >
              {part.text}
            </span>
          ) : (
            <span key={i}>{part.text}</span>
          )
        )}
      </span>
    );
  };

  return (
    <div className="w-full bg-[#15171B] border border-slate-800 rounded-2xl p-4 md:p-6 shadow-2xl relative overflow-hidden">
      <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#22c55e]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-800 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase bg-[#0F1115] text-[#22c55e] border border-[#22c55e]/30 px-2.5 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#22c55e]" />
            Live AI Scent Auditor Simulator
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
            See Why Editor Detectors Flag Your Story
          </h3>
          <p className="text-sm text-slate-400">
            Select your fiction genre and watch how the Scent Scrub Pipeline turns rejection into USD approval.
          </p>
        </div>

        {/* Genre Selector */}
        <div className="flex bg-[#0F1115] p-1 rounded-xl border border-slate-800 self-start md:self-center">
          {(['Werewolf', 'Mafia', 'Romance'] as const).map(genre => (
            <button
              key={genre}
              onClick={() => {
                setActiveTab(genre);
                setShowHumanVersion(false);
              }}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                activeTab === genre
                  ? 'bg-[#22c55e] text-slate-950 shadow-[0_0_12px_rgba(34,197,94,0.3)] font-bold'
                  : 'text-slate-400 hover:text-white hover:bg-[#15171B]'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Main Comparison Stage */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Left: Raw AI Output */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            !showHumanVersion
              ? 'bg-[#0F1115] border-red-900/40 ring-1 ring-red-500/30'
              : 'bg-[#0F1115]/40 border-slate-800 opacity-75'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-red-400 bg-red-950/60 px-2 py-0.5 rounded border border-red-900/50">
              <XCircle className="w-3.5 h-3.5" />
              RAW CHATGPT DRAFT (BEFORE SCRUB)
            </span>
            <span className="text-xs font-mono text-red-400 font-bold bg-red-950/80 px-2 py-0.5 rounded">
              {sample.scentScore}% AI Scent Detected
            </span>
          </div>

          <div className="text-sm text-slate-300 leading-relaxed font-serif bg-[#15171B] p-3 rounded-lg border border-slate-800 mb-3 min-h-[140px]">
            {renderHighlightedAiText(sample.aiVersion, sample.flaggedWords)}
          </div>

          <div className="bg-red-950/30 border border-red-900/40 rounded-lg p-2.5 text-xs text-red-300 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-red-400 block mb-0.5">Editor Response:</span>
              {sample.editorVerdict}
            </div>
          </div>
        </div>

        {/* Right: Human Scrubbed Version */}
        <div
          className={`p-4 rounded-xl border transition-all ${
            showHumanVersion
              ? 'bg-[#0F1115] border-[#22c55e]/40 ring-1 ring-[#22c55e]/30'
              : 'bg-[#0F1115]/20 border-slate-800/50 opacity-60'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#22c55e] bg-[#15171B] px-2 py-0.5 rounded border border-[#22c55e]/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              SCRUBBED HUMAN PROSE (AFTER PLAYBOOK)
            </span>
            <span className="text-xs font-mono text-[#22c55e] font-bold bg-[#15171B] px-2 py-0.5 rounded border border-[#22c55e]/20">
              0% AI Scent • 100% Human
            </span>
          </div>

          {showHumanVersion ? (
            <>
              <div className="text-sm text-[#22c55e]/90 leading-relaxed font-serif bg-[#15171B] p-3 rounded-lg border border-[#22c55e]/20 mb-3 min-h-[140px]">
                {sample.humanVersion}
              </div>

              <div className="bg-[#15171B] border border-[#22c55e]/30 rounded-lg p-2.5 text-xs text-emerald-300 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-[#22c55e] block mb-0.5">Editor Verdict:</span>
                  <span className="text-emerald-200">
                    APPROVED FOR CONTRACT: "Raw emotional pacing, gripping opening hook. Paid out at $1.20/1,000 words directly to USD account."
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center min-h-[200px] text-center p-4 bg-[#15171B]/50 rounded-lg border border-dashed border-slate-800">
              <p className="text-xs text-slate-400 mb-3 max-w-xs">
                Click below to simulate applying the Invisible Ghostwriter 4-Layer Scent Scrub to this text.
              </p>
              <button
                onClick={handleScrub}
                disabled={isScrubbing}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#22c55e] hover:bg-[#1eb054] text-slate-950 font-bold text-xs rounded-lg transition-all shadow-[0_0_15px_rgba(34,197,94,0.3)] cursor-pointer uppercase tracking-tight"
              >
                {isScrubbing ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Scrubbing AI Scent...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Run Scent Scrub Audit
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {showHumanVersion && (
        <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            Notice how zero plot points changed, but the prose feels 100% human-crafted?
          </span>
          <button
            onClick={() => setShowHumanVersion(false)}
            className="text-slate-400 hover:text-white underline cursor-pointer"
          >
            Reset Auditor
          </button>
        </div>
      )}
    </div>
  );
};
