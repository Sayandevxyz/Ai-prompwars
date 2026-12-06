// ============================================================
// src/components/Playbook/DefensePlaybook.tsx
// Personal Scam Defense Readiness Calculator & Zero-Cost Playbook
// ============================================================

import { memo, useState, useMemo, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import {
  calculateTargetDefenseScore,
  calculateBreachPreventionRate,
} from '@/lib/scamCompute';
import { VerificationChecklist } from './VerificationChecklist';
import { DefenseTipsGrid } from './DefenseTipsGrid';

export const DefensePlaybook = memo(function DefensePlaybook() {
  const { defenseProfiles, updateDefenseProfile, selectedChannel } = useAppContext();
  const [selectedProfileId, setSelectedProfileId] = useState<string>(defenseProfiles[0].profileId);

  const activeProfile = useMemo(() => {
    return defenseProfiles.find((p) => p.profileId === selectedProfileId) || defenseProfiles[0];
  }, [defenseProfiles, selectedProfileId]);

  const targetScore = useMemo(() => {
    return calculateTargetDefenseScore(activeProfile.dailySuspiciousInteractions);
  }, [activeProfile.dailySuspiciousInteractions]);

  const preventionRate = useMemo(() => {
    return calculateBreachPreventionRate(
      activeProfile.activeControlScore,
      activeProfile.dailySuspiciousInteractions
    );
  }, [activeProfile.activeControlScore, activeProfile.dailySuspiciousInteractions]);

  const defenseGap = useMemo(() => {
    return Math.max(0, targetScore - activeProfile.activeControlScore);
  }, [targetScore, activeProfile.activeControlScore]);

  const handleExposureChange = useCallback(
    (count: number) => {
      updateDefenseProfile(activeProfile.profileId, {
        dailySuspiciousInteractions: Math.max(1, count),
      });
    },
    [activeProfile.profileId, updateDefenseProfile]
  );

  const handleControlScoreChange = useCallback(
    (score: number) => {
      updateDefenseProfile(activeProfile.profileId, {
        activeControlScore: Math.max(0, score),
        hasTwoFactorAuth: score >= 60,
      });
    },
    [activeProfile.profileId, updateDefenseProfile]
  );

  return (
    <section aria-label="Defense Playbook and Scam Readiness Calculator" className="flex flex-col gap-6 fade-in">
      {/* Defense Readiness Calculator */}
      <div className="bg-slate-900/70 border border-slate-700/50 rounded-3xl p-6 backdrop-blur-md flex flex-col gap-5">
        <div>
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <span aria-hidden="true">🛡️</span> Personal Scam Defense Readiness Calculator
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Benchmark your digital hygiene against daily suspicious messages, emails, and links to close security gaps.
          </p>
        </div>

        {/* Profile Tab Selection */}
        <div className="flex flex-wrap gap-2">
          {defenseProfiles.map((profile) => {
            const isSelected = profile.profileId === selectedProfileId;
            return (
              <button
                key={profile.profileId}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedProfileId(profile.profileId)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  isSelected
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/40'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700/70'
                }`}
              >
                {profile.profileName}
              </button>
            );
          })}
        </div>

        {/* Sliders & Live Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 bg-slate-800/40 border border-slate-700/50 rounded-2xl p-4 flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300">
                <label htmlFor="daily-exposure-range">Daily Unverified Messages &amp; Links:</label>
                <span className="text-emerald-400 font-bold">{activeProfile.dailySuspiciousInteractions} / day</span>
              </div>
              <input
                id="daily-exposure-range"
                type="range"
                min="1"
                max="50"
                step="1"
                value={activeProfile.dailySuspiciousInteractions}
                onChange={(e) => handleExposureChange(parseFloat(e.target.value))}
                className="w-full mt-2 accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-300">
                <label htmlFor="control-score-range">Active Security Controls (2FA, Filters, Checks):</label>
                <span className="text-emerald-400 font-bold">{activeProfile.activeControlScore} / 100</span>
              </div>
              <input
                id="control-score-range"
                type="range"
                min="0"
                max="100"
                step="5"
                value={activeProfile.activeControlScore}
                onChange={(e) => handleControlScoreChange(parseFloat(e.target.value))}
                className="w-full mt-2 accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Target Shield Score
              </span>
              <div className="text-2xl font-black text-white mt-2">
                {targetScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                Recommended baseline for {activeProfile.dailySuspiciousInteractions} daily interactions.
              </p>
            </div>

            <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Current Readiness
              </span>
              <div className="text-2xl font-black text-emerald-400 mt-2">
                {activeProfile.activeControlScore} <span className="text-xs font-normal text-slate-400">pts</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                {defenseGap === 0
                  ? '✅ Meets resilient digital safety target.'
                  : '⚠️ Additional phishing defenses recommended.'}
              </p>
            </div>

            <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Breach Prevention
              </span>
              <div className="text-2xl font-black text-sky-400 mt-2">
                {preventionRate}%
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                Estimated block rate against credential &amp; payment scams.
              </p>
            </div>
          </div>
        </div>

        {defenseGap > 0 && (
          <div className="bg-amber-950/40 border border-amber-500/50 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-amber-200">
            <div className="flex items-center gap-2">
              <span className="text-lg" aria-hidden="true">🛠️</span>
              <div>
                <strong>Defense Gap Detected:</strong> Your current controls are short by{' '}
                <strong className="text-white">{defenseGap} points</strong>.
                Enable Passkeys/2FA and adopt the Official-Channel Callback Rule below to close the gap!
              </div>
            </div>
          </div>
        )}
      </div>

      <VerificationChecklist currentRiskIndex={selectedChannel.riskIndex} />
      <DefenseTipsGrid />
    </section>
  );
});
