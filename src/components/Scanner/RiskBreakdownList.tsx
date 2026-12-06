// ============================================================
// src/components/Scanner/RiskBreakdownList.tsx
// Itemized explainable scam red-flag breakdown
// ============================================================

import { memo } from 'react';
import type { ScamAnalysisResult } from '@/types';

interface RiskBreakdownListProps {
  analysis: ScamAnalysisResult;
}

export const RiskBreakdownList = memo(function RiskBreakdownList({
  analysis,
}: RiskBreakdownListProps) {
  return (
    <div className="bg-slate-900/60 border border-slate-700/50 rounded-3xl p-6 flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span aria-hidden="true">🔬</span> Why This Content Appears Risky ({analysis.redFlags.length} Signals)
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Transparent, plain-language breakdown of manipulation cues detected for {analysis.persona}
          </p>
        </div>
        <span className="text-xs text-slate-400">
          Confidence: <strong className="text-emerald-400">{analysis.confidencePercent}%</strong>
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {analysis.redFlags.map((flag) => (
          <article
            key={flag.id}
            className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-4 flex flex-col gap-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border ${
                    flag.severity === 'critical'
                      ? 'bg-red-950 text-red-400 border-red-500/50'
                      : flag.severity === 'high'
                      ? 'bg-orange-950 text-orange-400 border-orange-500/50'
                      : flag.severity === 'moderate'
                      ? 'bg-amber-950 text-amber-400 border-amber-500/50'
                      : 'bg-emerald-950 text-emerald-400 border-emerald-500/50'
                  }`}
                >
                  {flag.severity}
                </span>
                <h4 className="text-sm font-bold text-white">{flag.signal}</h4>
              </div>

              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-lg bg-slate-900 text-amber-300 border border-slate-700">
                “{flag.matchedExcerpt}”
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{flag.explanation}</p>

            <div className="text-xs text-emerald-300 bg-emerald-950/30 border border-emerald-500/30 rounded-xl px-3 py-2 flex items-start gap-2">
              <span aria-hidden="true">✅</span>
              <span>
                <strong>Safe Action:</strong> {flag.safeAction}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
});
