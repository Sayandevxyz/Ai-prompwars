// ============================================================
// src/types/scanner.ts
// Scam Scanner, URL Inspector & Persona Types
// ============================================================

export type ContentCategory = 'email' | 'message' | 'url' | 'offer' | 'social';

export interface UserPersona {
  id: string;
  name: string;
  subCategory: string;
  vulnerabilityLevel: 'high' | 'moderate' | 'standard';
  description: string;
}

export interface ScamRedFlag {
  id: string;
  signal: string;
  severity: 'critical' | 'high' | 'moderate' | 'low';
  matchedExcerpt: string;
  explanation: string;
  safeAction: string;
}

export interface ScamAnalysisResult {
  generatedAt: number;
  persona: string;
  contentType: string;
  language: string;
  riskScore: number;
  verdict: 'safe' | 'suspicious' | 'high-risk' | 'critical-scam';
  scamCategory: string;
  primaryTactic: string;
  confidencePercent: number;
  plainLanguageSummary: string;
  redFlags: ScamRedFlag[];
  actionableGuidance: string[];
}

export interface UrlVerificationStep {
  stepNumber: number;
  stage: string;
  status: 'safe' | 'warning' | 'danger';
  detail: string;
  guidance: string;
}

export interface UrlSecurityCheck {
  checkId: string;
  checkLabel: string;
  status: 'pass' | 'warn' | 'fail';
  riskRating: 'minimal' | 'low' | 'moderate' | 'severe';
  finding: string;
  recommendation: string;
}

export interface UrlInspectionReport {
  generatedAt: number;
  inspectedUrl: string;
  claimedBrand: string;
  domainHost: string;
  trustScore: number;
  riskLevel: 'low' | 'moderate' | 'critical';
  verdictSummary: string;
  verificationSteps: UrlVerificationStep[];
  securityChecks: UrlSecurityCheck[];
}

export interface SampleScamPreset {
  id: string;
  label: string;
  contentType: ContentCategory;
  sampleText: string;
}
