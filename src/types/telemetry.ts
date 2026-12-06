// ============================================================
// src/types/telemetry.ts
// Threat Channel Telemetry, Signals & Risk Severity Enums
// ============================================================

export enum TabId {
  Dashboard = 'dashboard',
  Scanner = 'scanner',
  Inspector = 'inspector',
  Playbook = 'playbook',
  Community = 'community',
}

export enum Language {
  English = 'en',
  Hindi = 'hi',
  Arabic = 'ar',
  Spanish = 'es',
}

export enum AccessibilityMode {
  Standard = 'standard',
  HighContrast = 'high-contrast',
  ReducedMotion = 'reduced-motion',
  ScreenReader = 'screen-reader',
}

export type RiskCategory =
  | 'Safe'
  | 'Low Risk'
  | 'Suspicious'
  | 'High Risk'
  | 'Critical Threat';

export interface ThreatChannel {
  channelId: string;
  channelName: string;
  riskIndex: number; // 0-100
  category: RiskCategory;
  dominantTactic: string;
  urgencyScore: number; // 0-100
  spoofingRate: number; // 0-100
  financialLureRate: number; // 0-100
  credentialHarvestRate: number; // 0-100
  socialPressureRate: number; // 0-100
  reportsPerHour: number;
  detectionConfidence: number; // 0-100%
  activeWaveAlert: boolean;
  lastUpdated: number;
  history: {
    urgency: number[];
    spoofing: number[];
    financialLure: number[];
    credentialHarvest: number[];
    socialPressure: number[];
  };
}

export interface SignalTrendMetric {
  type: string;
  unit: string;
  current: number;
  threshold: number;
  history: number[];
  status: 'Safe' | 'Moderate' | 'Elevated' | 'Critical';
}
