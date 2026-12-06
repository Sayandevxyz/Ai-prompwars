// ============================================================
// src/components/Playbook/VerificationChecklist.tsx
// Before-You-Click 5-Step Scam Verification Protocol
// ============================================================

import { memo } from 'react';

interface VerificationChecklistProps {
  currentRiskIndex: number;
}

const PROTOCOL_STEPS = [
  {
    step: 'Step 1',
    title: 'Pause & Reject Urgency',
    riskState: 'danger',
    desc: 'If a message threatens account suspension or legal arrest within hours, pause immediately.',
  },
  {
    step: 'Step 2',
    title: 'Inspect Domain & Sender',
    riskState: 'warning',
    desc: 'Check the exact root domain before the first slash and watch for lookalike typos.',
  },
  {
    step: 'Step 3',
    title: 'Never Share OTP / PIN',
    riskState: 'danger',
    desc: 'No legitimate bank, courier, or government officer will ever request your OTP or remote access.',
  },
  {
    step: 'Step 4',
    title: 'Verify Out-of-Band',
    riskState: 'safe',
    desc: 'Open your official bookmarked app or call the verified number on the back of your bank card.',
  },
  {
    step: 'Step 5',
    title: 'Block & Report',
    riskState: 'safe',
    desc: 'Report phishing links and scam numbers to help protect neighbors and block scam domains.',
  },
];

export const VerificationChecklist = memo(function VerificationChecklist({
  currentRiskIndex,
}: VerificationChecklistProps) {
  return (
    <div className="bg-slate-900/60 border border-slate-700/50 rounded-3xl p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span aria-hidden="true">🧭</span> Think Before You Click — 5-Step Verification Protocol
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Active channel risk is currently {currentRiskIndex}/100 — follow this sequence before trusting any unsolicited request.
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-xs font-bold border self-start sm:self-center ${
            currentRiskIndex >= 60
              ? 'bg-red-950/60 text-red-300 border-red-500/40'
              : 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40'
          }`}
        >
          {currentRiskIndex >= 60 ? 'Elevated Scam Alert' : 'Standard Vigilance'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {PROTOCOL_STEPS.map((item) => (
          <div
            key={item.step}
            className={`rounded-2xl p-4 border flex flex-col gap-2 ${
              item.riskState === 'danger'
                ? 'bg-red-950/20 border-red-500/30'
                : item.riskState === 'warning'
                ? 'bg-amber-950/20 border-amber-500/30'
                : 'bg-emerald-950/20 border-emerald-500/30'
            }`}
          >
            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
              {item.step}
            </span>
            <h4 className="font-bold text-sm text-white">{item.title}</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
});
