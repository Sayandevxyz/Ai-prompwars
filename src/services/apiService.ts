// ============================================================
// src/services/apiService.ts
// Frontend API client communicating with backend Express routes
// ============================================================

import type {
  ThreatChannel,
  UserPersona,
  ScamAnalysisResult,
  UrlInspectionReport,
  Language,
  ContentCategory,
} from '@/types';

export interface ScamAnalysisRequestPayload {
  content: string;
  contentType: ContentCategory;
  persona: UserPersona;
  language: Language;
}

export interface UrlInspectionRequestPayload {
  url: string;
  claimedBrand: string;
  channel: ThreatChannel;
  language: Language;
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL as string) || '';

export const apiService = {
  async fetchHealth(): Promise<{ status: string; uptime: number }> {
    const res = await fetch(`${API_BASE}/api/health`);
    if (!res.ok) {
      throw new Error(`Health check failed with status ${res.status}`);
    }
    return (await res.json()) as { status: string; uptime: number };
  },

  async analyzeScam(payload: ScamAnalysisRequestPayload): Promise<ScamAnalysisResult> {
    const res = await fetch(`${API_BASE}/api/analyze-scam`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ error: 'Network error' }));
      throw new Error(errorData.error || `HTTP ${res.status} failed to analyze scam content`);
    }

    return (await res.json()) as ScamAnalysisResult;
  },

  async inspectUrl(payload: UrlInspectionRequestPayload): Promise<UrlInspectionReport> {
    const res = await fetch(`${API_BASE}/api/inspect-url`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ error: 'Network error' }));
      throw new Error(errorData.error || `HTTP ${res.status} failed to inspect URL`);
    }

    return (await res.json()) as UrlInspectionReport;
  },

  async generateScamAdvisory(channel: ThreatChannel, language: Language): Promise<string> {
    const res = await fetch(`${API_BASE}/api/scam-advisory`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ channel, language }),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({ error: 'Network error' }));
      throw new Error(errorData.error || `HTTP ${res.status} failed to generate scam advisory`);
    }

    const data = await res.json();
    return data.advisory as string;
  },
};
