import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Zap,
  ShieldCheck,
  BookOpen,
  DollarSign,
  Layers,
  Sparkles,
  Volume2,
  VolumeX,
  FileText,
  Lock,
  Flame,
  Globe,
  HelpCircle,
  Eye,
  Check
} from 'lucide-react';
import { BONUSES, TESTIMONIALS } from './data/scentData';
import { ScentAuditTool } from './components/ScentAuditTool';
import { ScentDictionaryPreview } from './components/ScentDictionaryPreview';
import { UsdCalculator } from './components/UsdCalculator';
import { LayeringPipelineVisualizer } from './components/LayeringPipelineVisualizer';
import { DesignBlueprintModal } from './components/DesignBlueprintModal';
import { CheckoutModal } from './components/CheckoutModal';
import { StickyMobileCta } from './components/StickyMobileCta';

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isBlueprintOpen, setIsBlueprintOpen] = useState(false);
  const [soundPlaying, setSoundPlaying] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const bookCoverPath = '/src/assets/images/ghostwriter_book_cover_1785522482730.jpg';

  const playDomAlertSound = () => {
    setSoundPlaying(true);
    setTimeout(() => setSoundPlaying(false), 2000);
  };

  const openCheckout = () => {
    setIsCheckoutOpen(true);
  };

  const PRIMARY_CTA_TEXT = "I'm Ready to Earn in USD --> Get the Playbook Now";

  const faqs = [
    {
      q: 'Will this work for Werewolf, Mafia, and Billionaire Romance fiction?',
      a: 'Yes! The 4-Layer Production Pipeline is genre-agnostic. Whether you write Alpha Werewolf rejections, Sicilian mafia standoffs, or CEO secret babies, the Scent Audit erases the exact same robotic phrasing that human editors hate.'
    },
    {
      q: 'Do I need a paid ChatGPT Plus or Claude Pro subscription?',
      a: 'No. The playbook teaches you a process mindset, not a plugin. You can use free ChatGPT 4o-mini, DeepSeek, or Claude free tier to generate the raw skeleton, then layer the human prose using the playbook rules.'
    },
    {
      q: 'How do I receive my earnings in Nigeria?',
      a: 'The USD Platform Directory (Bonus #2) details all platforms paying via Payoneer, Direct Bank Wire (to GTBank/Access/FirstBank Domiciliary accounts), or USDT crypto, allowing you to convert USD directly at parallel rates.'
    },
    {
      q: 'What if an editor still flags my work as AI?',
      a: 'We offer a 100% Money-Back Guarantee. If you follow the 4-Layer Scent Audit and your manuscript is rejected for AI Scent, simply show us your draft and editor email for a full 100% refund.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-slate-200 font-sans selection:bg-[#22c55e] selection:text-slate-950 pb-20 md:pb-12">
      {/* Top Notification Bar */}
      <header className="sticky top-0 z-30 bg-[#0A0B0D]/95 border-b border-slate-800 backdrop-blur-md px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 text-[#d4af37] font-mono font-bold">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#d4af37]"></span>
            </span>
            <span className="tracking-widest uppercase">DOMICILIARY USD RATE: ₦1,500/$1</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsBlueprintOpen(true)}
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 hover:text-[#22c55e] bg-[#15171B] border border-slate-800 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#22c55e]" />
              <span>Inspect Design Blueprint</span>
            </button>
            <button
              onClick={openCheckout}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-black text-slate-950 bg-[#22c55e] hover:bg-[#1eb054] px-4 py-1.5 rounded-lg transition-all cursor-pointer shadow-[0_0_15px_rgba(34,197,94,0.3)]"
            >
              <span>Get Playbook</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Bridge Container */}
      <main className="max-w-4xl mx-auto px-4 pt-8 md:pt-12">        {/* SECTION 1: THE MIRROR */}
        <section className="mb-14 text-center md:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-white leading-[1.05] tracking-tighter mb-6">
            Stop Chasing <span className="text-[#22c55e]">"Magic Prompts."</span> The Reason Your Stories Are Still Being Rejected Isn't Your AI—It's the Scent.
          </h1>

          <div className="bg-[#15171B] border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 text-slate-300 leading-relaxed text-sm md:text-base border-l-4 border-l-[#d4af37] shadow-2xl">
            <p>
              You know the feeling. You spend your whole weekend on a story. You've tweaked the prompts a hundred times. You're sure the plot is fire. Then the email hits: <span className="text-red-400 font-mono font-bold italic bg-red-950/60 px-2 py-0.5 rounded border border-red-900/50">"Rejected. Robotic. Lacks soul."</span>
            </p>
            <p className="text-[#d4af37] font-medium italic">
              Omo, it’s frustrating. You're spending your last data and your electricity, fighting with a chatbot, just to be told by an editor that your work "smells" like AI.
            </p>
            <p>
              You're not a copy-paste fraud; you're a writer trying to make a living. But while you're stuck in a loop of rejections, you're watching the Naira fall and seeing other people post alerts of <span className="text-[#22c55e] font-bold">$500 and $1,000</span> in their domiciliary accounts.
            </p>
          </div>
        </section>

        {/* SECTION 2: THE HIDDEN COST */}
        <section className="mb-14">
          <div className="bg-gradient-to-br from-red-950/30 via-[#15171B] to-[#0F1115] border border-red-900/40 rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-red-500" />

            <h2 className="text-lg md:text-2xl font-extrabold text-white mb-4 tracking-tight">
              It’s Not Just About the Money...
            </h2>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed space-y-3 font-light">
              It’s the feeling that you're wasting your youth. It’s the shame of knowing you have the skill, but you're being blocked by a digital gatekeeper you don't understand. Every "Rejected" email is a reminder that if you don't crack this code now, you'll be stuck in this struggle forever.
            </p>
          </div>
        </section>

        {/* SECTION 3: THE INVISIBLE WALL */}
        <section className="mb-14">
          <div className="bg-[#15171B] border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
              Here is the truth: You can't prompt your way out of this.
            </h2>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              The editors at those big USD-paying sites aren't just using software detectors. They are using their eyes. They can spot "AI Scent" from a mile away—the rhythmic monotony, the "Tapestry" metaphors, the robotic summaries at the end of every scene. To them, your work doesn't look like a story. <span className="text-white font-bold underline decoration-red-500 decoration-2">It looks like a textbook.</span>
            </p>

            {/* Live Interactive Scent Auditor Tool */}
            <div className="pt-4">
              <ScentAuditTool />
            </div>
          </div>
        </section>

        {/* SECTION 4: THE SHIFT */}
        <section className="mb-14">
          <div className="bg-[#15171B] border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
              But there is a secret. The A-list ghostwriters aren't using "better prompts." They are using a Production Pipeline.
            </h2>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              They don't treat the AI as an author; they treat it as a raw material generator. They don't "generate" chapters; they layer them. They build a skeleton, add a sensory layer, and then plant a human emotional layer. By the time the editor sees it, the "Scent" is gone. <span className="text-[#22c55e] font-bold">The AI is invisible.</span>
            </p>

            {/* Layering Visualizer */}
            <LayeringPipelineVisualizer />
          </div>
        </section>

        {/* SECTION 5: THE PATH */}
        <section className="mb-14">
          <div className="bg-gradient-to-r from-[#15171B] via-[#0F1115] to-[#15171B] border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
              To do this, you need to move from a "Prompting" mindset to a "Process" mindset.
            </h2>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              You need to know exactly how to map a high-density plot and how to perform a "Scent Audit" that scrubs every robotic fingerprint from your prose.
            </p>
          </div>
        </section>

        {/* SECTION 6: THE VEHICLE */}
        <section className="mb-14" id="the-vehicle">
          <div className="bg-[#15171B] border-2 border-[#22c55e]/40 rounded-3xl p-6 md:p-10 relative overflow-hidden shadow-[0_0_30px_rgba(34,197,94,0.1)]">
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#22c55e]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Product Book Mockup */}
              <div className="w-full md:w-1/3 flex justify-center shrink-0">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#22c55e] to-[#d4af37] rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
                  <img
                    src={bookCoverPath}
                    alt="The Invisible AI Ghostwriter Playbook Cover"
                    className="relative rounded-xl border border-slate-700 shadow-2xl max-w-[220px] md:max-w-[240px] w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Vehicle Copy */}
              <div className="w-full md:w-2/3 space-y-4">
                <h2 className="text-2xl md:text-3xl font-black text-white tracking-tighter">
                  That is exactly why I built The Invisible AI Ghostwriter.
                </h2>

                <p className="text-sm md:text-base text-slate-200 leading-relaxed">
                  This isn't a "prompt course." It's a technical playbook. I've taken everything I learned from the trenches—from the first "Robotic" rejection to the first $1,000 alert—and turned it into a step-by-step system.
                </p>

                <p className="text-sm md:text-base text-[#22c55e] font-semibold leading-relaxed">
                  Whether you're writing Mafia, Werewolf, or Romance, this playbook gives you the exact workflow to produce prose that passes human review and earns USD.
                </p>

                {/* PLACEMENT 1 CTA BUTTON */}
                <div className="pt-4">
                  <button
                    onClick={openCheckout}
                    className="w-full py-4 px-6 bg-[#22c55e] hover:bg-[#1eb054] text-slate-950 font-black text-sm md:text-base rounded-xl transition-all shadow-[0_0_25px_rgba(34,197,94,0.35)] flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-tight"
                  >
                    <span>{PRIMARY_CTA_TEXT}</span>
                  </button>
                  <div className="text-center text-[11px] text-slate-400 mt-2 font-mono">
                    ✓ Instant Access PDF • 100% Money-Back Guarantee
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: THE PROOF */}
        <section className="mb-14">
          <div className="bg-[#15171B] border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6">
            <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
              I'm not talking about theories. I'm talking about results.
            </h2>

            <p className="text-sm md:text-base text-slate-300 leading-relaxed">
              I stopped guessing and started engineering. The same editors who used to reject me are now approving my work because the "voice" is finally human. When you stop the "copy-paste" habit and start the "Layering" process, the results are instant.
            </p>

            {/* Dom Alert Sound & Earnings Calculator */}
            <div className="bg-[#0F1115] p-4 rounded-xl border border-slate-800 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={playDomAlertSound}
                  className="p-3 bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/40 rounded-xl hover:bg-[#22c55e]/30 transition-all cursor-pointer shadow-[0_0_15px_rgba(34,197,94,0.2)]"
                  title="Simulate $500 Dom Account Alert"
                >
                  {soundPlaying ? <Volume2 className="w-6 h-6 animate-pulse" /> : <VolumeX className="w-6 h-6" />}
                </button>
                <div>
                  <div className="text-xs font-mono text-[#22c55e] font-bold">
                    [PING!] USD DOM ACCOUNT ALERT SIMULATOR
                  </div>
                  <div className="text-sm font-bold text-white">
                    {soundPlaying ? '🔔 $500.00 Received from WebNovel Editor' : 'Click speaker icon to simulate alert'}
                  </div>
                </div>
              </div>
              <span className="text-xs text-slate-400 hidden sm:inline">GTBank / Access Dom Account</span>
            </div>

            {/* Testimonial Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              {TESTIMONIALS.map(t => (
                <div key={t.id} className="bg-[#0F1115] p-4 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={t.avatar}
                        alt={t.name}
                        className="w-9 h-9 rounded-full object-cover border border-[#22c55e]/40"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="text-xs font-bold text-white">{t.name}</div>
                        <div className="text-[10px] text-slate-400">{t.location} • {t.genre}</div>
                      </div>
                    </div>
                    <p className="text-xs text-slate-300 italic leading-relaxed">
                      "{t.quote}"
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-800/80 flex justify-between items-center text-[10px] font-mono">
                    <span className="text-[#22c55e] font-bold">{t.earnings}</span>
                    <span className="text-slate-500">{t.date}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Calculator */}
            <UsdCalculator />
          </div>
        </section>

        {/* SECTION 8: THE EDGE (BONUSES) */}
        <section className="mb-14" id="bonuses">
          <div className="bg-[#15171B] border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6">
            <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-tight">
              When you grab the playbook today, I'm not just giving you the system. I'm giving you the "Shortcut Pack":
            </h2>

            {/* Bonuses Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {BONUSES.map(b => (
                <div
                  key={b.id}
                  className="bg-[#0F1115] p-5 rounded-2xl border border-slate-800 hover:border-[#22c55e]/40 transition-all flex flex-col justify-between relative overflow-hidden"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-[#22c55e] bg-[#15171B] px-2.5 py-0.5 rounded border border-[#22c55e]/30">
                        {b.number}
                      </span>
                      {b.badge && (
                        <span className="text-[10px] font-bold text-[#d4af37] bg-[#15171B] px-2 py-0.5 rounded border border-[#d4af37]/40">
                          {b.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-white">{b.title}</h3>
                    <h4 className="text-xs font-semibold text-[#22c55e]">{b.subtitle}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {b.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-mono">Verified Value</span>
                    <span className="text-[#d4af37] font-bold font-mono">{b.value}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Dictionary Preview Component */}
            <ScentDictionaryPreview />

            {/* PLACEMENT 2 CTA BUTTON */}
            <div className="pt-2">
              <button
                onClick={openCheckout}
                className="w-full py-4 px-6 bg-[#22c55e] hover:bg-[#1eb054] text-slate-950 font-black text-sm md:text-base rounded-xl transition-all shadow-[0_0_25px_rgba(34,197,94,0.35)] flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-tight"
              >
                <span>{PRIMARY_CTA_TEXT}</span>
              </button>
              <div className="text-center text-[11px] text-slate-400 mt-2 font-mono">
                ✓ Includes Complete 4-Piece Shortcut Pack • Instant Access
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 9: THE INVITATION */}
        <section className="mb-14">
          <div className="bg-gradient-to-br from-[#15171B] via-[#0F1115] to-[#15171B] border border-slate-800 rounded-3xl p-6 md:p-8 space-y-6">
            <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
              You have two choices.
            </h2>

            <div className="grid md:grid-cols-2 gap-4 pt-2">
              {/* Choice 1 */}
              <div className="bg-[#0F1115] p-5 rounded-2xl border border-red-900/40 space-y-3">
                <div className="text-xs font-mono font-bold text-red-400 uppercase">
                  CHOICE #1: THE GAMBLE
                </div>
                <h3 className="text-base font-bold text-white">
                  Keep Gambling With Your Data
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  You can keep using "magic prompts," spending your money on data and light, hoping the editor happens to be in a good mood when they open your file.
                </p>
              </div>

              {/* Choice 2 */}
              <div className="bg-[#15171B] p-5 rounded-2xl border border-[#22c55e]/40 space-y-3">
                <div className="text-xs font-mono font-bold text-[#22c55e] uppercase">
                  CHOICE #2: THE PIPELINE
                </div>
                <h3 className="text-base font-bold text-white">
                  Learn the Professional Pipeline
                </h3>
                <p className="text-xs text-[#22c55e]/90 leading-relaxed">
                  Or, you can learn the professional ghostwriting pipeline and start seeing actual $500 and $1,000 alerts hit your domiciliary account consistently.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 10: THE CLOSE */}
        <section className="mb-16" id="the-close">
          <div className="bg-gradient-to-br from-[#15171B] via-[#0F1115] to-[#15171B] border-2 border-[#22c55e] rounded-3xl p-6 md:p-10 text-center space-y-6 shadow-[0_0_30px_rgba(34,197,94,0.2)] relative overflow-hidden">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#22c55e]/10 rounded-full blur-3xl pointer-events-none" />

            <h2 className="text-2xl md:text-4xl font-black text-white tracking-tighter">
              Stop the struggle. Stop the "Robotic" rejections.
            </h2>

            <p className="text-lg md:text-xl font-bold text-[#d4af37] max-w-xl mx-auto">
              It's time to become the invisible hand.
            </p>

            {/* PLACEMENT 3 CTA BUTTON */}
            <div className="max-w-md mx-auto space-y-3 pt-2">
              <button
                onClick={openCheckout}
                className="w-full py-5 px-6 bg-[#22c55e] hover:bg-[#1eb054] text-slate-950 font-black text-base md:text-lg rounded-xl transition-all shadow-[0_0_35px_rgba(34,197,94,0.4)] flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-1 active:translate-y-0 uppercase tracking-tight"
              >
                <span>{PRIMARY_CTA_TEXT}</span>
              </button>

              <div className="flex items-center justify-center gap-4 text-xs font-mono text-slate-300 pt-1">
                <span>Price: ₦9,800 / $10 USD</span>
                <span>•</span>
                <span className="text-[#22c55e]">Instant PDF Download</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="mb-16">
          <div className="bg-[#15171B] border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
              <HelpCircle className="w-4 h-4 text-[#22c55e]" />
              FREQUENTLY ASKED QUESTIONS
            </div>

            <h3 className="text-xl md:text-2xl font-bold text-white mb-4 tracking-tight">
              Got Questions Before Getting Started?
            </h3>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#0F1115] border border-slate-800 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full p-4 text-left font-bold text-sm text-white flex justify-between items-center gap-3 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <span className="text-[#22c55e] text-lg font-mono">{activeFaq === idx ? '−' : '+'}</span>
                  </button>
                  {activeFaq === idx && (
                    <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-xs text-slate-500 space-y-2 border-t border-slate-900 pt-8 pb-12">
          <p>© 2026 The Invisible AI Ghostwriter Playbook. All Rights Reserved.</p>
          <p className="text-[11px] text-slate-600 max-w-lg mx-auto">
            Not affiliated with ChatGPT, OpenAI, Anthropic, or WebNovel. Designed exclusively for independent fiction ghostwriters.
          </p>
        </footer>
      </main>

      {/* Modals & Mobile Sticky CTA */}
      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
      <DesignBlueprintModal isOpen={isBlueprintOpen} onClose={() => setIsBlueprintOpen(false)} />
      <StickyMobileCta onOpenCheckout={openCheckout} />
    </div>
  );
}
