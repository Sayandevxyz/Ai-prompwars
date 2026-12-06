// ============================================================
// src/test/api.test.ts
// Express 5 Backend Gateway, Validators & Cache Tests
// ============================================================

import { describe, it, expect } from 'vitest';
import { hashPayload } from '../../server/cache';
import {
  validateChannel,
  validatePersona,
  validateScamContent,
  validateUrlInput,
} from '../../server/validators';
import { getAiScamAnalysis, getScamAdvisoryText } from '../../server/aiService';
import { getAiUrlInspection } from '../../server/urlAiService';
import { DEFAULT_CHANNELS, DEFAULT_PERSONAS } from '@/lib/constants';

describe('ScamShield Backend Validators & AI Services', () => {
  it('generates deterministic 16-char SHA-256 cache keys', () => {
    const h1 = hashPayload({ content: 'test', lang: 'en' });
    const h2 = hashPayload({ content: 'test', lang: 'en' });
    expect(h1).toBe(h2);
    expect(h1).toHaveLength(16);
  });

  it('validates threat channels and personas strictly', () => {
    expect(validateChannel(DEFAULT_CHANNELS[0])).toBe(true);
    expect(validateChannel({ channelId: '', riskIndex: 500 })).toBe(false);
    expect(validatePersona(DEFAULT_PERSONAS[0])).toBe(true);
    expect(validatePersona(null)).toBe(false);
  });

  it('sanitizes and validates scam text and URL inputs', () => {
    expect(validateScamContent('hi')).toBeNull();
    expect(validateScamContent('URGENT: Verify your KYC OTP immediately')).toBeTruthy();
    expect(validateUrlInput('a')).toBeNull();
    expect(validateUrlInput('http://paypa1-verify.xyz/login')).toBeTruthy();
  });

  it('returns structured scam analysis with red flags for phishing SMS', async () => {
    const result = await getAiScamAnalysis(
      'URGENT: Your bank account will be suspended. Submit your OTP at http://sbi-kyc.xyz/verify',
      'message',
      DEFAULT_PERSONAS[0],
      'en'
    );
    expect(result.riskScore).toBeGreaterThanOrEqual(70);
    const redFlags = result.redFlags;
    const actionableGuidance = result.actionableGuidance;
    if (!Array.isArray(redFlags)) {
      throw new Error('Expected redFlags to be an array');
    }
    if (!Array.isArray(actionableGuidance)) {
      throw new Error('Expected actionableGuidance to be an array');
    }
    expect(redFlags.length).toBeGreaterThan(0);
    expect(actionableGuidance.length).toBeGreaterThan(0);
  });

  it('returns forensic URL inspection report for spoofed link', async () => {
    const report = await getAiUrlInspection(
      'http://paypa1-secure-verify.xyz/login',
      'PayPal',
      DEFAULT_CHANNELS[2],
      'en'
    );
    expect(typeof report.trustScore).toBe('number');
    expect((report.trustScore as number)).toBeLessThan(50);
    expect(Array.isArray(report.securityChecks)).toBe(true);
  });

  it('generates localized emergency scam advisory text', async () => {
    const advisory = await getScamAdvisoryText(DEFAULT_CHANNELS[1], 'en');
    expect(advisory).toContain('URGENT SCAM ALERT');
  });
});
