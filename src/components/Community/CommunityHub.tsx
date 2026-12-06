// ============================================================
// src/components/Community/CommunityHub.tsx
// Community Scam Watch pledges, collective impact, and multilingual advisories
// ============================================================

import { memo, useState, useMemo, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { calculateCommunityShieldImpact } from '@/lib/scamCompute';
import { apiService } from '@/services/apiService';
import { TRANSLATIONS } from '@/lib/constants';
import { PledgeCard } from './PledgeCard';

export const CommunityHub = memo(function CommunityHub() {
  const {
    pledges,
    togglePledge,
    alerts,
    dismissAlert,
    selectedChannel,
    language,
  } = useAppContext();

  const [aiAdvisory, setAiAdvisory] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const collectiveMetrics = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const p of pledges) {
      counts[p.category] = p.currentParticipants;
    }
    return calculateCommunityShieldImpact(counts);
  }, [pledges]);

  const handleGenerateAdvisory = useCallback(async () => {
    setIsGenerating(true);
    try {
      const advisory = await apiService.generateScamAdvisory(selectedChannel, language);
      setAiAdvisory(advisory);
    } catch {
      setAiAdvisory(
        `URGENT SCAM ALERT for ${selectedChannel.channelName}: Active Risk Index is ${selectedChannel.riskIndex}/100. Do not click unverified links, never share OTPs, and warn vulnerable relatives.`
      );
    } finally {
      setIsGenerating(false);
    }
  }, [selectedChannel, language]);

  return (
    <section aria-label="Community Scam Watch and Collective Impact Hub" className="flex flex-col gap-6 fade-in">
      {/* Top Collective Impact KPI Banner */}
      <div className="bg-gradient-to-r from-emerald-950/60 to-slate-900/80 border border-emerald-500/40 rounded-3xl p-6 backdrop-blur-md flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs uppercase font-bold tracking-wider text-emerald-400">
            Collective Digital Safety Impact
          </span>
          <h2 className="text-2xl font-black text-white mt-1">
            Community Scam Watch Dashboard
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
            When families and neighborhoods share scam warnings early, verify urgent requests, and enable 2FA for seniors, successful digital fraud drops dramatically.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="bg-slate-900/80 border border-emerald-500/40 rounded-2xl p-4 text-center min-w-[140px]">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Scams Blocked</span>
            <div className="text-3xl font-black text-emerald-400 mt-1">
              {collectiveMetrics.totalScamsBlocked.toLocaleString()}
            </div>
          </div>

          <div className="bg-slate-900/80 border border-sky-500/40 rounded-2xl p-4 text-center min-w-[140px]">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Funds Protected</span>
            <div className="text-3xl font-black text-sky-400 mt-1">
              ${Math.round(collectiveMetrics.totalFundsProtectedUsd / 1000)}k
            </div>
          </div>
        </div>
      </div>

      {/* Emergency Scam Advisories & AI Generator */}
      <div className="bg-slate-900/60 border border-slate-700/50 rounded-3xl p-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span aria-hidden="true">📢</span> Multilingual Community Scam Advisories
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Instant automated warning broadcasts for family groups, campuses, and neighborhood watches.
            </p>
          </div>

          <button
            type="button"
            onClick={handleGenerateAdvisory}
            disabled={isGenerating}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
          >
            {isGenerating ? 'Synthesizing Broadcast…' : 'Generate Localized Advisory'}
          </button>
        </div>

        {aiAdvisory && (
          <div
            role="region"
            aria-label="Generated community scam advisory"
            className={`p-4 bg-slate-800/80 border border-slate-700 rounded-2xl text-slate-100 text-sm leading-relaxed ${
              language === 'ar' ? 'font-arabic text-right' : ''
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 mb-2">
              <span aria-hidden="true">📡</span>
              <span>Official ScamShield Broadcast ({language.toUpperCase()}):</span>
            </div>
            <p>{aiAdvisory}</p>
          </div>
        )}

        {/* Active Scam Alert Banners */}
        <div className="flex flex-col gap-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              role="alert"
              aria-live="assertive"
              className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                alert.severity === 'emergency'
                  ? 'bg-red-950/30 border-red-500/50 text-red-200'
                  : 'bg-amber-950/30 border-amber-500/50 text-amber-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-xl" aria-hidden="true">
                  {alert.severity === 'emergency' ? '🚨' : '⚠️'}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300">
                      {alert.channel}
                    </span>
                    <h4 className="font-bold text-sm text-white">{alert.headline}</h4>
                  </div>
                  <p className="text-xs text-slate-300 mt-1">{alert.instructions}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => dismissAlert(alert.id)}
                className="text-xs px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 self-end sm:self-center focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                Acknowledge
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Community Digital Safety Pledges Grid */}
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span aria-hidden="true">🤝</span> Community Scam-Prevention Pledges
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Join collective safety habits to empower everyone and stop digital fraud before it spreads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pledges.map((pledge) => (
            <PledgeCard
              key={pledge.id}
              pledge={pledge}
              onToggle={togglePledge}
              pledgedLabel={t.pledged || 'Pledged Active'}
              pledgeNowLabel={t.pledgeNow || 'Take Safety Pledge'}
            />
          ))}
        </div>
      </div>
    </section>
  );
});
