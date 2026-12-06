// ============================================================
// src/components/Inspector/SecurityCheckTable.tsx
// Multi-layer URL & Website Forensic Check Comparison Table
// ============================================================

import { memo } from 'react';
import type { UrlSecurityCheck } from '@/types';

interface SecurityCheckTableProps {
  securityChecks: UrlSecurityCheck[];
}

export const SecurityCheckTable = memo(function SecurityCheckTable({
  securityChecks,
}: SecurityCheckTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
            <th className="py-3 px-3">Security Layer</th>
            <th className="py-3 px-3">Status</th>
            <th className="py-3 px-3">Risk Rating</th>
            <th className="py-3 px-3">Forensic Finding</th>
            <th className="py-3 px-3">Recommended Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/70">
          {securityChecks.map((check) => (
            <tr key={check.checkId} className="hover:bg-slate-800/30 transition-colors">
              <td className="py-3 px-3 font-bold text-white whitespace-nowrap">{check.checkLabel}</td>
              <td className="py-3 px-3">
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-black uppercase border ${
                    check.status === 'fail'
                      ? 'bg-red-950 text-red-400 border-red-500/40'
                      : check.status === 'warn'
                      ? 'bg-amber-950 text-amber-400 border-amber-500/40'
                      : 'bg-emerald-950 text-emerald-400 border-emerald-500/40'
                  }`}
                >
                  {check.status}
                </span>
              </td>
              <td className="py-3 px-3 capitalize text-slate-300 font-semibold">{check.riskRating}</td>
              <td className="py-3 px-3 text-slate-200">{check.finding}</td>
              <td className="py-3 px-3 text-slate-400">{check.recommendation}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
});
