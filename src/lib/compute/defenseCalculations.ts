// ============================================================
// src/lib/compute/defenseCalculations.ts
// Personal Defense Readiness, Breach Prevention & Community Impact Math
// ============================================================

import { clamp } from './asserts';

export function calculateTargetDefenseScore(dailySuspiciousInteractions: number): number {
  const exposure = clamp(dailySuspiciousInteractions, 1, 100);
  return Math.round(clamp(55 + Math.log2(exposure + 1) * 8, 60, 96));
}

export function calculateBreachPreventionRate(
  activeControlScore: number,
  dailySuspiciousInteractions: number
): number {
  const control = clamp(activeControlScore, 0, 100);
  const exposurePenalty = clamp(dailySuspiciousInteractions, 1, 100) * 0.18;
  return Math.round(clamp(control * 0.96 - exposurePenalty + 12, 10, 99));
}

export function calculateCommunityShieldImpact(participantCounts: Record<string, number>): {
  totalScamsBlocked: number;
  totalFundsProtectedUsd: number;
} {
  const scamsPerUser: Record<string, number> = {
    'verify-calls': 4,
    'enable-2fa': 6,
    'report-phishing': 5,
    'protect-elders': 7,
  };

  const usdPerUser: Record<string, number> = {
    'verify-calls': 320,
    'enable-2fa': 480,
    'report-phishing': 260,
    'protect-elders': 650,
  };

  let totalScamsBlocked = 0;
  let totalFundsProtectedUsd = 0;

  for (const [category, count] of Object.entries(participantCounts)) {
    const safeCount = Math.max(0, Number.isFinite(count) ? count : 0);
    totalScamsBlocked += safeCount * (scamsPerUser[category] ?? 3);
    totalFundsProtectedUsd += safeCount * (usdPerUser[category] ?? 250);
  }

  return {
    totalScamsBlocked: Math.round(totalScamsBlocked),
    totalFundsProtectedUsd: Math.round(totalFundsProtectedUsd),
  };
}
