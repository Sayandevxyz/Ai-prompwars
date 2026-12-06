// ============================================================
// src/components/Dashboard/ThreatTelemetryDashboard.tsx
// Live Digital Scam Telemetry, SVG Threat Radar, and Signal Sparklines
// ============================================================

import { memo } from 'react';
import { useThreatAnalytics } from '@/hooks/useThreatAnalytics';
import { Sparkline } from '@/components/shared/Sparkline';
import { ChannelCard } from '@/components/shared/ChannelCard';
import { ThreatRadarMap } from './ThreatRadarMap';

export const ThreatTelemetryDashboard = memo(function ThreatTelemetryDashboard() {
  const {
    channels,
    currentChannel,
    selectedChannelId,
    setSelectedChannelId,
    riskCategory,
    riskColor,
    waveStatus,
    signalBreakdown,
    simulatePhishingSpike,
    simulateTakedownSweep,
  } = useThreatAnalytics();

  return (
    <section aria-label="Digital Scam Threat Telemetry Dashboard" className="flex flex-col gap-6 fade-in">
      {/* Top Hero KPI Banner */}
      <div className="bg-slate-900/70 border border-slate-700/50 rounded-3xl p-6 relative overflow-hidden backdrop-blur-md">
        <div
          className="absolute -right-24 -top-24 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none"
          style={{ backgroundColor: riskColor }}
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                Selected Threat Channel
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-500" />
              <span className="text-xs text-slate-300 font-semibold">{currentChannel.channelName}</span>
            </div>

            <div className="flex items-baseline gap-4 mt-2">
              <h1 className="text-5xl font-black text-white tracking-tight" style={{ color: riskColor }}>
                {currentChannel.riskIndex}
              </h1>
              <div>
                <span className="text-lg font-bold text-white block leading-snug">
                  {riskCategory}
                </span>
                <span className="text-xs text-slate-400">
                  Dominant Tactic: <strong className="text-slate-200">{currentChannel.dominantTactic}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Velocity & Coercion Wave Indicators */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-2xl p-4 min-w-[200px]">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 font-medium">Attack Velocity</span>
                <span className="text-sm" aria-hidden="true">🛡️</span>
              </div>
              <div className="text-base font-bold text-white mt-1">
                {currentChannel.reportsPerHour}{' '}
                <span className="text-xs text-slate-400 font-normal">reports / hr</span>
              </div>
              <div className="text-xs text-slate-400 mt-1">
                AI Confidence: <strong className="text-slate-200">{currentChannel.detectionConfidence}%</strong>
              </div>
            </div>

            <div
              className={`rounded-2xl p-4 min-w-[230px] border transition-all ${
                waveStatus.isWaveActive
                  ? 'bg-amber-950/40 border-amber-500/50 text-amber-200'
                  : 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider">Coercion Wave</span>
                <span aria-hidden="true">{waveStatus.isWaveActive ? '⚠️' : '✅'}</span>
              </div>
              <div className="text-sm font-black mt-1 capitalize">
                {waveStatus.severity} Threat
              </div>
              <p className="text-[11px] text-slate-300 mt-1 leading-snug line-clamp-2">
                {waveStatus.rationale}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Simulation Controls */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-slate-400 font-medium">Threat Simulation Engine:</span>
            <button
              type="button"
              onClick={simulatePhishingSpike}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-red-900/60 border border-red-500/50 text-red-200 hover:bg-red-800/80 transition-all focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              ⚡ Simulate Phishing Wave (+22 Risk)
            </button>
            <button
              type="button"
              onClick={simulateTakedownSweep}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-900/60 border border-emerald-500/50 text-emerald-200 hover:bg-emerald-800/80 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              🛡️ Simulate Takedown Sweep (-28 Risk)
            </button>
          </div>
          <span className="text-[11px] text-slate-400">
            Updated: {new Date(currentChannel.lastUpdated).toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Grid: SVG Threat Radar (Left) & Signal Sparklines (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <ThreatRadarMap
          channels={channels}
          selectedChannelId={selectedChannelId}
          onSelectChannel={setSelectedChannelId}
        />

        {/* Scam Signal Sparklines Panel */}
        <div className="lg:col-span-5 bg-slate-900/60 rounded-3xl border border-slate-700/50 p-6 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span aria-hidden="true">📈</span> Scam Signal Trend Sparklines
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Multi-vector social-engineering telemetry ({currentChannel.channelName})
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {signalBreakdown.map((signal) => (
              <div
                key={signal.type}
                className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-[115px]">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-white">{signal.type}</span>
                  </div>
                  <div className="text-xs font-semibold text-slate-200 mt-0.5">
                    {signal.current}
                    {signal.unit === '%' ? '%' : ''}{' '}
                    <span className="text-[10px] text-slate-400">/ alert {signal.threshold}</span>
                  </div>
                </div>

                <div className="flex-1 flex justify-center">
                  <Sparkline
                    values={signal.history}
                    color={signal.current >= signal.threshold ? '#ef4444' : '#10b981'}
                    width={120}
                    height={32}
                    label={`${signal.type} 7-hour trend`}
                  />
                </div>

                <div className="text-right min-w-[70px]">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      signal.status === 'Critical'
                        ? 'bg-red-950 text-red-400 border border-red-500/40'
                        : signal.status === 'Elevated' || signal.status === 'Moderate'
                        ? 'bg-amber-950 text-amber-400 border border-amber-500/40'
                        : 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                    }`}
                  >
                    {signal.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-[11px] text-slate-400 bg-slate-800/30 rounded-xl p-3 border border-slate-700/30">
            💡 <strong>Think Before You Click:</strong> Over 82% of successful phishing attacks combine artificial urgency with a lookalike link or OTP request.
          </div>
        </div>
      </div>

      {/* Monitored Digital Channels Grid */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <span aria-hidden="true">🌐</span> Monitored Digital Channels ({channels.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {channels.map((channel) => (
            <ChannelCard
              key={channel.channelId}
              channel={channel}
              isSelected={channel.channelId === selectedChannelId}
              onSelect={setSelectedChannelId}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
