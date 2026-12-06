// ============================================================
// src/test/inspector.test.ts
// URL structural heuristics & edge-case tests
// ============================================================

import { describe, it, expect } from 'vitest';
import { assessUrlStructure } from '@/lib/scamCompute';

describe('URL Structural Inspector Heuristics', () => {
  it('treats clean HTTPS official domains as low risk', () => {
    const res = assessUrlStructure('https://www.google.com/search');
    expect(res.isHttps).toBe(true);
    expect(res.hasSuspiciousTld).toBe(false);
    expect(res.hasIpHost).toBe(false);
    expect(res.quickRiskScore).toBeLessThan(25);
  });

  it('flags raw IP address hosts as high risk', () => {
    const res = assessUrlStructure('http://192.168.1.42/bank-login');
    expect(res.hasIpHost).toBe(true);
    expect(res.quickRiskScore).toBeGreaterThanOrEqual(60);
  });

  it('flags @ credential obfuscation in URLs', () => {
    const res = assessUrlStructure('https://bank.com@evil-login.top/verify');
    expect(res.quickRiskScore).toBeGreaterThanOrEqual(55);
  });
});
