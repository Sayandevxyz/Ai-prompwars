// ============================================================
// src/test/scamScoring.test.ts
// Unit tests for pure ScamShield scoring, wave & defense algorithms
// ============================================================

import { describe, it, expect } from 'vitest';
import {
  getRiskCategory,
  getRiskColor,
  calculateCompositeRiskIndex,
  evaluateCoercionWave,
  calculateTargetDefenseScore,
  calculateBreachPreventionRate,
  calculateCommunityShieldImpact,
  assessUrlStructure,
} from '@/lib/scamCompute';

describe('ScamShield Risk Scoring Engine', () => {
  it('maps risk scores to expected severity categories', () => {
    expect(getRiskCategory(10)).toBe('Safe');
    expect(getRiskCategory(35)).toBe('Low Risk');
    expect(getRiskCategory(55)).toBe('Suspicious');
    expect(getRiskCategory(75)).toBe('High Risk');
    expect(getRiskCategory(92)).toBe('Critical Threat');
  });

  it('returns distinct color tokens for low vs critical risk', () => {
    expect(getRiskColor(15)).toBe('#10b981');
    expect(getRiskColor(90)).toBe('#ef4444');
  });

  it('computes bounded composite risk index', () => {
    const score = calculateCompositeRiskIndex(80, 90, 70, 85, 60);
    expect(score).toBeGreaterThanOrEqual(70);
    expect(score).toBeLessThanOrEqual(100);
  });

  it('detects active coercion wave on high risk & report volume', () => {
    const wave = evaluateCoercionWave(84, 150, 88);
    expect(wave.isWaveActive).toBe(true);
    expect(wave.severity).toBe('critical');
  });

  it('calculates defense target score and breach prevention rate', () => {
    const target = calculateTargetDefenseScore(15);
    expect(target).toBeGreaterThanOrEqual(60);
    expect(target).toBeLessThanOrEqual(96);

    const prevention = calculateBreachPreventionRate(85, 10);
    expect(prevention).toBeGreaterThan(75);
  });

  it('aggregates community shield impact accurately', () => {
    const impact = calculateCommunityShieldImpact({
      'verify-calls': 10,
      'enable-2fa': 10,
    });
    expect(impact.totalScamsBlocked).toBe(100);
    expect(impact.totalFundsProtectedUsd).toBe(8000);
  });

  it('flags lookalike and disposable TLD URLs structurally', () => {
    const res = assessUrlStructure('http://paypa1-secure-verify.xyz/login');
    expect(res.isHttps).toBe(false);
    expect(res.hasSuspiciousTld).toBe(true);
    expect(res.hasLookalikePattern).toBe(true);
    expect(res.quickRiskScore).toBeGreaterThanOrEqual(70);
  });
});
