// ============================================================
// src/lib/compute/riskScoring.ts
// Deterministic Scam Risk Index, Severity Category & Color Mapping
// ============================================================

import type { RiskCategory } from '@/types';
import { clamp } from './asserts';

export function getRiskCategory(riskIndex: number): RiskCategory {
  const score = clamp(riskIndex, 0, 100);
  if (score <= 20) return 'Safe';
  if (score <= 40) return 'Low Risk';
  if (score <= 60) return 'Suspicious';
  if (score <= 80) return 'High Risk';
  return 'Critical Threat';
}

export function getRiskColor(riskIndex: number): string {
  const score = clamp(riskIndex, 0, 100);
  if (score <= 20) return '#10b981'; // Emerald
  if (score <= 40) return '#0ea5e9'; // Sky
  if (score <= 60) return '#f59e0b'; // Amber
  if (score <= 80) return '#f97316'; // Orange
  return '#ef4444'; // Red
}

export function calculateCompositeRiskIndex(
  urgencyScore: number,
  spoofingRate: number,
  financialLureRate: number,
  credentialHarvestRate: number,
  socialPressureRate: number
): number {
  const weighted =
    clamp(urgencyScore, 0, 100) * 0.22 +
    clamp(spoofingRate, 0, 100) * 0.24 +
    clamp(financialLureRate, 0, 100) * 0.18 +
    clamp(credentialHarvestRate, 0, 100) * 0.22 +
    clamp(socialPressureRate, 0, 100) * 0.14;

  return Math.round(clamp(weighted, 0, 100));
}

export function evaluateCoercionWave(
  riskIndex: number,
  reportsPerHour: number,
  urgencyScore: number
): {
  isWaveActive: boolean;
  severity: 'low' | 'moderate' | 'high' | 'critical';
  rationale: string;
} {
  const score = clamp(riskIndex, 0, 100);
  if (score >= 78 || (reportsPerHour >= 120 && urgencyScore >= 75)) {
    return {
      isWaveActive: true,
      severity: 'critical',
      rationale: `Coordinated scam wave active (${reportsPerHour} reports/hr) with aggressive urgency coercion.`,
    };
  }
  if (score >= 58 || reportsPerHour >= 70) {
    return {
      isWaveActive: true,
      severity: 'high',
      rationale: `Elevated impersonation activity detected across this channel (${reportsPerHour} reports/hr).`,
    };
  }
  if (score >= 38) {
    return {
      isWaveActive: false,
      severity: 'moderate',
      rationale: 'Moderate background phishing traffic. Verify unfamiliar links before interacting.',
    };
  }
  return {
    isWaveActive: false,
    severity: 'low',
    rationale: 'Baseline channel threat activity. Standard verification habits remain sufficient.',
  };
}
