// ============================================================
// src/components/Community/PledgeCard.tsx
// Community digital safety pledge card with progress bar
// ============================================================

import { memo } from 'react';
import type { CommunityPledge } from '@/types';

interface PledgeCardProps {
  pledge: CommunityPledge;
  onToggle: (pledgeId: string) => void;
  pledgedLabel: string;
  pledgeNowLabel: string;
}

export const PledgeCard = memo(function PledgeCard({
  pledge,
  onToggle,
  pledgedLabel,
  pledgeNowLabel,
}: PledgeCardProps) {
  const progressPercent = Math.min(
    100,
    Math.round((pledge.currentParticipants / Math.max(1, pledge.targetParticipants)) * 100)
  );

  return (
    <article className="bg-slate-900/60 border border-slate-700/50 rounded-3xl p-5 flex flex-col justify-between gap-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-bold text-base text-white">{pledge.title}</h4>
          <span className="text-[11px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-0.5 rounded-full whitespace-nowrap">
            {pledge.currentParticipants} / {pledge.targetParticipants}
          </span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">{pledge.description}</p>
      </div>

      <div className="flex flex-col gap-2">
        <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>Blocks ~{pledge.scamsPreventedPerUser} scams/member</span>
          <span>Protects ~${pledge.fundsProtectedUsdPerUser}/member</span>
        </div>

        <button
          type="button"
          onClick={() => onToggle(pledge.id)}
          aria-pressed={pledge.userPledged}
          className={`mt-1 w-full py-2.5 rounded-xl text-xs font-bold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
            pledge.userPledged
              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/40'
              : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
          }`}
        >
          {pledge.userPledged ? `✔ ${pledgedLabel}` : pledgeNowLabel}
        </button>
      </div>
    </article>
  );
});
