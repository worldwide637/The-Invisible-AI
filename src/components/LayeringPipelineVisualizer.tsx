import React, { useState } from 'react';
import { Layers, ShieldCheck, Cpu, Feather, Sparkles, Check } from 'lucide-react';

export const LayeringPipelineVisualizer: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: 'LAYER 01',
      title: 'The High-Density Skeleton',
      icon: Cpu,
      subtitle: 'Raw Plot Mapping',
      description: 'Never let ChatGPT invent plot pacing. You supply a high-tension scene outline with character motives and conflict points.',
      aiRole: 'Generates basic scene backbone',
      humanTouch: 'Sets cliffhangers & pacing markers',
      tag: 'No AI Scent Yet'
    },
    {
      num: 'LAYER 02',
      title: 'The Sensory Layering',
      icon: Feather,
      subtitle: 'Physical Reality Scrub',
      description: 'Replace vague feelings ("a surge of anger") with physical sensations: cold sweat, clenching teeth, smell of copper, creaking floorboards.',
      aiRole: 'Provides word count volume',
      humanTouch: 'Injects 5-sense sensory details',
      tag: 'Removes Abstract Metaphors'
    },
    {
      num: 'LAYER 03',
      title: 'Voice-Planting (Alpha Vault)',
      icon: Sparkles,
      subtitle: 'Character Accent & Cadence',
      description: 'Inject cold, sharp dialogue rhythms for Mafia Dons or possessive Alphas so characters don\'t sound like polite AI assistants.',
      aiRole: 'Follows dialogue cadence rules',
      humanTouch: 'Plants authentic character voice',
      tag: 'Eliminates Polite Chatbot Tone'
    },
    {
      num: 'LAYER 04',
      title: 'The Scent-Kill Audit',
      icon: ShieldCheck,
      subtitle: 'Final Editor Filter Scrub',
      description: 'Run the 100+ Scent-Kill dictionary scan. Erase "tapestry", "testament to", and preachy scene summaries. Document becomes 100% human.',
      aiRole: 'Zero AI fingerprints remaining',
      humanTouch: 'Stamped "APPROVED FOR USD CONTRACT"',
      tag: '100% Human Approved'
    }
  ];

  return (
    <div className="bg-[#15171B] border border-slate-800 rounded-2xl p-5 md:p-7 my-8 text-white shadow-xl">
      <div className="flex items-center gap-2 text-xs font-mono text-[#22c55e] bg-[#0F1115] border border-[#22c55e]/30 px-3 py-1 rounded-full w-fit mb-3">
        <Layers className="w-3.5 h-3.5 text-[#22c55e]" />
        The 4-Layer Production Pipeline
      </div>

      <h3 className="text-xl md:text-2xl font-bold mb-2 tracking-tight">
        How A-List Ghostwriters Erase the "AI Scent"
      </h3>
      <p className="text-xs md:text-sm text-slate-400 mb-6">
        Stop copy-pasting raw ChatGPT chapters. The secret is layering. Click through each layer of the production engine below:
      </p>

      {/* Steps Navigation Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          const isActive = activeStep === idx;
          return (
            <button
              key={step.num}
              onClick={() => setActiveStep(idx)}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#22c55e] text-slate-950 border-[#22c55e] shadow-[0_0_12px_rgba(34,197,94,0.3)] font-bold'
                  : 'bg-[#0F1115] text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] font-mono font-bold ${isActive ? 'text-slate-900' : 'text-[#22c55e]'}`}>
                  {step.num}
                </span>
                <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
              </div>
              <div className="text-xs font-bold truncate">{step.title}</div>
            </button>
          );
        })}
      </div>

      {/* Active Layer Details */}
      <div className="bg-[#0F1115] p-5 rounded-xl border border-slate-800 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3 mb-4">
          <div>
            <span className="text-xs font-mono text-[#22c55e] font-bold block">
              {steps[activeStep].num}: {steps[activeStep].subtitle}
            </span>
            <h4 className="text-lg font-bold text-white">
              {steps[activeStep].title}
            </h4>
          </div>
          <span className="text-xs font-mono font-bold text-[#d4af37] bg-[#15171B] border border-[#d4af37]/30 px-3 py-1 rounded-full w-fit">
            {steps[activeStep].tag}
          </span>
        </div>

        <p className="text-sm text-slate-300 mb-5 leading-relaxed">
          {steps[activeStep].description}
        </p>

        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div className="bg-[#15171B] p-3 rounded-lg border border-slate-800">
            <div className="text-slate-400 font-bold mb-1">AI Machine Input:</div>
            <div className="text-slate-300">{steps[activeStep].aiRole}</div>
          </div>
          <div className="bg-[#15171B] p-3 rounded-lg border border-[#22c55e]/30">
            <div className="text-[#22c55e] font-bold mb-1">Human Writer Layer:</div>
            <div className="text-[#22c55e]/90 font-medium">{steps[activeStep].humanTouch}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
