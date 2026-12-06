// ============================================================
// src/components/shared/ChannelCard.tsx
// Memoized digital threat channel card with risk index & wave badge
// ============================================================

import { memo } from 'react';
import type { ThreatChannel } from '@/types';
import { getRiskColor } from '@/lib/scamCompute';

interface ChannelCardProps {
  channel: ThreatChannel;
  isSelected: boolean;
  onSelect: (channelId: string) => void;
}

export const ChannelCard = memo(function ChannelCard({
  channel,
  isSelected,
  onSelect,
}: ChannelCardProps) {
  const riskColor = getRiskColor(channel.riskIndex);

  return (
    <div
      role="article"
      aria-label={`${channel.channelName} scam threat status`}
      className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition-all ${
        isSelected
          ? 'bg-slate-900/90 border-emerald-500 shadow-lg shadow-emerald-950/40'
          : 'bg-slate-900/60 border-slate-700/50 hover:border-slate-600'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-bold text-white text-sm leading-snug">{channel.channelName}</h3>
          <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
            Tactic: <span className="text-slate-200 font-semibold">{channel.dominantTactic}</span>
          </p>
        </div>
        <div
          className="px-2.5 py-1 rounded-xl text-xs font-black text-white flex items-center gap-1 shadow-inner whitespace-nowrap"
          style={{ backgroundColor: `${riskColor}25`, borderColor: riskColor, borderWidth: '1px' }}
        >
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: riskColor }} aria-hidden="true" />
          <span>RISK {channel.riskIndex}</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs py-2 px-3 bg-slate-800/40 rounded-xl border border-slate-700/30">
        <div>
          <div className="text-slate-400 text-[10px] uppercase">Urgency</div>
          <div className="font-bold text-slate-100">{channel.urgencyScore}%</div>
        </div>
        <div>
          <div className="text-slate-400 text-[10px] uppercase">Reports/h</div>
          <div className="font-bold text-slate-100">{channel.reportsPerHour}</div>
        </div>
        <div>
          <div className="text-slate-400 text-[10px] uppercase">AI Conf.</div>
          <div className="font-bold text-slate-100">{channel.detectionConfidence}%</div>
        </div>
      </div>

      {channel.activeWaveAlert && (
        <div className="flex items-center gap-1.5 text-xs text-amber-400 bg-amber-950/40 px-2.5 py-1 rounded-lg border border-amber-800/50">
          <span aria-hidden="true">⚠️</span>
          <span className="font-medium">Active Scam Wave Alert</span>
        </div>
      )}

      <button
        type="button"
        onClick={() => onSelect(channel.channelId)}
        aria-pressed={isSelected}
        className={`w-full py-2 rounded-xl text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
          isSelected
            ? 'bg-emerald-600 text-white shadow-md shadow-emerald-900/30'
            : 'bg-slate-800 text-slate-300 hover:bg-slate-700/80 hover:text-white'
        }`}
      >
        {isSelected ? 'Active Telemetry' : 'Switch Telemetry'}
      </button>
    </div>
  );
});
