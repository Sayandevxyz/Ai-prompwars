// ============================================================
// src/components/Playbook/DefenseTipsGrid.tsx
// Zero-Cost Digital Scam Defense Playbook Grid
// ============================================================

import { memo } from 'react';
import { DEFENSE_PLAYBOOK_TIPS } from '@/lib/constants';

export const DefenseTipsGrid = memo(function DefenseTipsGrid() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <span aria-hidden="true">🛠️</span> Zero-Cost Digital Scam Defense Playbook
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Practical, high-impact habits anyone can set up in under 5 minutes to prevent financial and identity theft.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DEFENSE_PLAYBOOK_TIPS.map((tip) => (
          <article
            key={tip.id}
            className="bg-slate-900/60 border border-slate-700/50 rounded-3xl p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-base text-white">{tip.title}</h4>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-950 text-emerald-400 border border-emerald-500/40 whitespace-nowrap">
                  {tip.costEstimate} • {tip.difficulty}
                </span>
              </div>
              <span className="text-xs font-bold text-sky-400">{tip.protectionGain}</span>
              <p className="text-xs text-slate-300 leading-relaxed">{tip.summary}</p>
            </div>

            <ol className="flex flex-col gap-1.5 text-xs text-slate-300 bg-slate-800/40 p-3.5 rounded-2xl border border-slate-700/40">
              {tip.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">{i + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </div>
  );
});
