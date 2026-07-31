import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Lock, CheckCircle2, Download, Zap, CreditCard, Smartphone, ArrowRight, Sparkles } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const [currency, setCurrency] = useState<'USD' | 'NGN'>('NGN');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'transfer' | 'usdt'>('card');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [timeLeft, setTimeLeft] = useState(899); // 14 mins 59s countdown

  useEffect(() => {
    if (!isOpen) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen]);

  if (!isOpen) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
    }, 1200);
  };

  const usdPrice = 10;
  const ngnPrice = 9800;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A0B0D]/90 backdrop-blur-md animate-fade-in">
      <div className="bg-[#15171B] border border-slate-800 rounded-2xl w-full max-w-lg max-h-[92vh] flex flex-col shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="flex items-center justify-between p-4 bg-[#0F1115] border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-[#22c55e]/10 border border-[#22c55e]/30 rounded-lg text-[#22c55e]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white tracking-tight">
                Secure Checkout • The Invisible AI Ghostwriter
              </h3>
              <p className="text-[11px] text-[#22c55e] font-mono">
                Instant PDF & Shortcut Pack Download
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-[#15171B] hover:bg-slate-800 rounded-lg transition-all cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Timer Bar */}
        <div className="bg-[#15171B] border-b border-[#d4af37]/30 px-4 py-2 flex items-center justify-between text-xs text-[#d4af37]">
          <span className="flex items-center gap-1.5 font-medium">
            <Zap className="w-3.5 h-3.5 text-[#d4af37] animate-pulse" />
            Fast-Action Bonus Pack Reserved For:
          </span>
          <span className="font-mono font-bold text-[#d4af37]">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-4 custom-scrollbar">
          {isSuccess ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/40 rounded-full flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-[#22c55e] font-bold block mb-1">
                  PAYMENT SUCCESSFUL
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight">
                  Welcome to the Pipeline, {name || 'Freelancer'}!
                </h3>
                <p className="text-xs text-slate-300 mt-2 max-w-sm mx-auto leading-relaxed">
                  Your payment has been processed. We've sent your instant download link to <span className="font-bold text-[#22c55e]">{email}</span> along with your 4-Piece Shortcut Pack.
                </p>
              </div>

              <div className="bg-[#0F1115] p-4 rounded-xl border border-slate-800 text-left space-y-2 text-xs">
                <div className="font-bold text-white border-b border-slate-800 pb-2 flex items-center justify-between">
                  <span>Your Access Package:</span>
                  <span className="text-[#22c55e]">UNLOCKED</span>
                </div>
                <div className="text-slate-300 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                  The Invisible AI Ghostwriter Core Playbook (PDF)
                </div>
                <div className="text-slate-300 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                  Bonus #1: 100+ Scent-Kill Dictionary
                </div>
                <div className="text-slate-300 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                  Bonus #2: USD Platform Directory & Contacts
                </div>
                <div className="text-slate-300 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                  Bonus #3: Alpha Voice-Planting Vault
                </div>
                <div className="text-slate-300 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                  Bonus #4: Submission Hygiene Checklist
                </div>
              </div>

              <button
                onClick={() => {
                  alert('Download starting... (Playbook & Shortcut Pack PDF)');
                }}
                className="w-full py-3.5 bg-[#22c55e] hover:bg-[#1eb054] text-slate-950 font-black text-sm rounded-xl transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)] flex items-center justify-center gap-2 cursor-pointer uppercase tracking-tight"
              >
                <Download className="w-4 h-4" />
                Download Playbook & Bonuses Now (PDF)
              </button>
            </div>
          ) : (
            <form onSubmit={handlePay} className="space-y-4">
              {/* Currency Toggle */}
              <div className="flex items-center justify-between bg-[#0F1115] p-2 rounded-xl border border-slate-800">
                <span className="text-xs font-semibold text-slate-300 pl-1">
                  Select Billing Currency:
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setCurrency('NGN')}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                      currency === 'NGN'
                        ? 'bg-[#22c55e] text-slate-950 shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                        : 'bg-[#15171B] text-slate-400 hover:text-white'
                    }`}
                  >
                    Naira (₦9,800)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency('USD')}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition-all ${
                      currency === 'USD'
                        ? 'bg-[#22c55e] text-slate-950 shadow-[0_0_10px_rgba(34,197,94,0.3)]'
                        : 'bg-[#15171B] text-slate-400 hover:text-white'
                    }`}
                  >
                    USD ($10.00)
                  </button>
                </div>
              </div>

              {/* Order Summary Box */}
              <div className="bg-[#0F1115] p-3.5 rounded-xl border border-slate-800 text-xs space-y-2">
                <div className="flex justify-between font-bold text-white pb-2 border-b border-slate-800">
                  <span>The Invisible AI Ghostwriter + Shortcut Pack</span>
                  <span className="text-[#22c55e] font-mono text-sm">
                    {currency === 'NGN' ? '₦9,800' : '$10.00'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-400 space-y-1">
                  <div className="flex justify-between">
                    <span>• Core Playbook & 4-Layer Engine</span>
                    <span className="text-[#22c55e]">INCLUDED</span>
                  </div>
                  <div className="flex justify-between">
                    <span>• 100+ Word Scent-Kill Dictionary</span>
                    <span className="text-[#d4af37]">FREE BONUS</span>
                  </div>
                  <div className="flex justify-between">
                    <span>• USD Platform Directory (Pays to Dom Acct)</span>
                    <span className="text-[#d4af37]">FREE BONUS</span>
                  </div>
                  <div className="flex justify-between">
                    <span>• Voice-Planting Vault & Hygiene Checklist</span>
                    <span className="text-[#d4af37]">FREE BONUS</span>
                  </div>
                </div>
              </div>

              {/* Inputs */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-slate-300 font-semibold mb-1">
                    Your Full Name:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Tunde Adebayo"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full bg-[#0F1115] border border-slate-800 text-xs text-white p-2.5 rounded-xl focus:outline-none focus:border-[#22c55e]"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-300 font-semibold mb-1">
                    Email Address (For Instant Playbook Access):
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. yourname@gmail.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-[#0F1115] border border-slate-800 text-xs text-white p-2.5 rounded-xl focus:outline-none focus:border-[#22c55e]"
                  />
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="block text-xs text-slate-300 font-semibold mb-1.5">
                  Choose Payment Option:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-2 text-center rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-[#15171B] border-[#22c55e] text-[#22c55e]'
                        : 'bg-[#0F1115] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    Debit Card / Paystack
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('transfer')}
                    className={`p-2 text-center rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'transfer'
                        ? 'bg-[#15171B] border-[#22c55e] text-[#22c55e]'
                        : 'bg-[#0F1115] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    Bank Transfer
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('usdt')}
                    className={`p-2 text-center rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'usdt'
                        ? 'bg-[#15171B] border-[#22c55e] text-[#22c55e]'
                        : 'bg-[#0F1115] border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Zap className="w-4 h-4" />
                    USDT / Crypto
                  </button>
                </div>
              </div>

              {/* Pay Submit Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full py-4 bg-[#22c55e] hover:bg-[#1eb054] text-slate-950 font-black text-sm rounded-xl transition-all shadow-[0_0_25px_rgba(34,197,94,0.35)] flex items-center justify-center gap-2 cursor-pointer uppercase tracking-tight"
              >
                {isProcessing ? (
                  <span>Processing Access...</span>
                ) : (
                  <>
                    <span>
                      Complete Purchase ({currency === 'NGN' ? '₦35,000' : '$27.00'})
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#22c55e]" />
                <span>100% Money-Back Guarantee if editor flags AI Scent</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
