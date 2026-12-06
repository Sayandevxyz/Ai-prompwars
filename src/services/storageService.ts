// ============================================================
// src/services/storageService.ts
// Offline-first resilient browser persistence with safeParse<T>()
// ============================================================

import type {
  ThreatChannel,
  UserPersona,
  ScamAnalysisResult,
  DefenseProfile,
  CommunityPledge,
} from '@/types';
import {
  DEFAULT_CHANNELS,
  DEFAULT_PERSONAS,
  DEFAULT_DEFENSE_PROFILES,
  DEFAULT_PLEDGES,
} from '@/lib/constants';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const STORAGE_KEYS = {
  CHANNELS: 'scamshield_channels_v1',
  SELECTED_CHANNEL: 'scamshield_selected_channel_id_v1',
  PERSONA: 'scamshield_active_persona_v1',
  ANALYSIS: 'scamshield_last_analysis_v1',
  PROFILES: 'scamshield_defense_profiles_v1',
  PLEDGES: 'scamshield_community_pledges_v1',
} as const;

export const storageService = {
  getChannels(): ThreatChannel[] {
    if (typeof window === 'undefined') return DEFAULT_CHANNELS;
    return safeParse<ThreatChannel[]>(localStorage.getItem(STORAGE_KEYS.CHANNELS), DEFAULT_CHANNELS);
  },

  saveChannels(channels: ThreatChannel[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.CHANNELS, JSON.stringify(channels));
    } catch {
      // Storage quota or sandboxed iframe
    }
  },

  getSelectedChannelId(): string {
    if (typeof window === 'undefined') return DEFAULT_CHANNELS[0].channelId;
    return safeParse<string>(localStorage.getItem(STORAGE_KEYS.SELECTED_CHANNEL), DEFAULT_CHANNELS[0].channelId);
  },

  saveSelectedChannelId(channelId: string): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.SELECTED_CHANNEL, JSON.stringify(channelId));
    } catch {
      // Ignored
    }
  },

  getActivePersona(): UserPersona {
    if (typeof window === 'undefined') return DEFAULT_PERSONAS[0];
    return safeParse<UserPersona>(localStorage.getItem(STORAGE_KEYS.PERSONA), DEFAULT_PERSONAS[0]);
  },

  saveActivePersona(persona: UserPersona): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.PERSONA, JSON.stringify(persona));
    } catch {
      // Ignored
    }
  },

  getLastAnalysis(): ScamAnalysisResult | null {
    if (typeof window === 'undefined') return null;
    return safeParse<ScamAnalysisResult | null>(localStorage.getItem(STORAGE_KEYS.ANALYSIS), null);
  },

  saveLastAnalysis(result: ScamAnalysisResult): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.ANALYSIS, JSON.stringify(result));
    } catch {
      // Ignored
    }
  },

  getDefenseProfiles(): DefenseProfile[] {
    if (typeof window === 'undefined') return DEFAULT_DEFENSE_PROFILES;
    return safeParse<DefenseProfile[]>(localStorage.getItem(STORAGE_KEYS.PROFILES), DEFAULT_DEFENSE_PROFILES);
  },

  saveDefenseProfiles(profiles: DefenseProfile[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.PROFILES, JSON.stringify(profiles));
    } catch {
      // Ignored
    }
  },

  getPledges(): CommunityPledge[] {
    if (typeof window === 'undefined') return DEFAULT_PLEDGES;
    return safeParse<CommunityPledge[]>(localStorage.getItem(STORAGE_KEYS.PLEDGES), DEFAULT_PLEDGES);
  },

  savePledges(pledges: CommunityPledge[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(STORAGE_KEYS.PLEDGES, JSON.stringify(pledges));
    } catch {
      // Ignored
    }
  },
};
