// ============================================================
// src/components/Dashboard/ThreatRadarMap.tsx
// Pure SVG Threat Vector Radar Map with WCAG SC 1.1.1 Twin Representation
// ============================================================

import { memo } from 'react';
import type { ThreatChannel } from '@/types';
import { getRiskColor } from '@/lib/scamCompute';

interface ThreatRadarMapProps {
  channels: ThreatChannel[];
  selectedChannelId: string;
  onSelectChannel: (channelId: string) => void;
}

const NODE_COORDINATES = [
  { cx: 300, cy: 160 }, // Phishing Emails
  { cx: 160, cy: 75 },  // SMS & WhatsApp
  { cx: 450, cy: 90 },  // Fake Websites
  { cx: 460, cy: 235 }, // Fake Offers
  { cx: 170, cy: 230 }, // Social Engineering
];

export const ThreatRadarMap = memo(function ThreatRadarMap({
  channels,
  selectedChannelId,
  onSelectChannel,
}: ThreatRadarMapProps) {
  return (
    <div className="lg:col-span-7 bg-slate-900/60 rounded-3xl border border-slate-700/50 p-6 flex flex-col gap-4">
      <div>
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <span aria-hidden="true">🗺️</span> Digital Scam Threat Radar &amp; Vector Grid
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Real-time spatial risk overview across monitored digital scam channels
        </p>
      </div>

      {/* WCAG SC 1.1.1 Twin Representation Rule: Textual equivalent */}
      <ul className="sr-only" aria-label="Digital scam threat radar description">
        {channels.map((channel) => (
          <li key={channel.channelId}>
            Channel {channel.channelName}: Risk Index is {channel.riskIndex} out of 100, Category {channel.category},
            dominant tactic is {channel.dominantTactic},
            incident volume is {channel.reportsPerHour} reports per hour,
            wave alert is {channel.activeWaveAlert ? 'Active campaign' : 'Normal baseline'}.
          </li>
        ))}
      </ul>

      {/* Native SVG Threat Radar Canvas */}
      <div className="w-full bg-[#020817] rounded-2xl border border-slate-800 p-4 overflow-hidden relative">
        <svg
          viewBox="0 0 600 320"
          aria-hidden="true"
          role="presentation"
          className="w-full h-auto max-h-[340px]"
        >
          <defs>
            <linearGradient id="radarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0f172a" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="600" height="320" fill="url(#radarGrad)" rx="12" />
          {[60, 120, 180, 240].map((y) => (
            <line key={`grid-h-${y}`} x1="20" y1={y} x2="580" y2={y} stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
          ))}
          {[120, 240, 360, 480].map((x) => (
            <line key={`grid-v-${x}`} x1={x} y1="20" x2={x} y2="300" stroke="#334155" strokeWidth="0.5" strokeDasharray="3 3" />
          ))}

          {/* Attack Vector Link Arcs */}
          <g stroke="#64748b" strokeWidth="1" opacity="0.4">
            <path d="M 160 75 Q 230 120 300 160 T 450 90" fill="none" strokeDasharray="4 4" />
            <path d="M 170 230 Q 250 190 300 160 T 460 235" fill="none" strokeDasharray="4 4" />
          </g>

          {/* Channel Nodes */}
          {channels.map((channel, idx) => {
            const pos = NODE_COORDINATES[idx] || { cx: 200 + idx * 60, cy: 150 };
            const color = getRiskColor(channel.riskIndex);
            const isSelected = channel.channelId === selectedChannelId;

            return (
              <g key={channel.channelId} className="cursor-pointer" onClick={() => onSelectChannel(channel.channelId)}>
                {channel.riskIndex >= 75 && (
                  <circle cx={pos.cx} cy={pos.cy} r="34" fill="none" stroke={color} strokeWidth="1.5" opacity="0.3" className="animate-ping" />
                )}
                {isSelected && (
                  <circle cx={pos.cx} cy={pos.cy} r="30" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="4 2" />
                )}
                <circle cx={pos.cx} cy={pos.cy} r="22" fill="#0f172a" stroke={color} strokeWidth="3" />
                <text x={pos.cx} y={pos.cy + 4} textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">
                  {channel.riskIndex}
                </text>
                <text x={pos.cx} y={pos.cy + 36} textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">
                  {channel.channelName.split(' ')[0]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800">
        <span>Scam Risk Scale:</span>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="w-2 h-2 rounded-full bg-emerald-500" /> Safe (0-20)
          </span>
          <span className="flex items-center gap-1 text-sky-400">
            <span className="w-2 h-2 rounded-full bg-sky-500" /> Low (21-40)
          </span>
          <span className="flex items-center gap-1 text-amber-400">
            <span className="w-2 h-2 rounded-full bg-amber-500" /> Suspicious (41-60)
          </span>
          <span className="flex items-center gap-1 text-red-400">
            <span className="w-2 h-2 rounded-full bg-red-500" /> Critical (81+)
          </span>
        </div>
      </div>
    </div>
  );
});
