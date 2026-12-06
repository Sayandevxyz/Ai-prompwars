// ============================================================
// src/context/types.ts
// Global Application Context Interface
// ============================================================

import type {
  TabId,
  Language,
  AccessibilityMode,
  ThreatChannel,
  UserPersona,
  ScamAnalysisResult,
  DefenseProfile,
  CommunityPledge,
  ScamAlert,
} from '@/types';

export interface AppContextValue {
  activeTab: TabId;
  setActiveTab: (tab: TabId) => void;
  channels: ThreatChannel[];
  selectedChannelId: string;
  selectedChannel: ThreatChannel;
  setSelectedChannelId: (id: string) => void;
  updateChannel: (channelId: string, updates: Partial<ThreatChannel>) => void;
  personas: UserPersona[];
  activePersona: UserPersona;
  setActivePersona: (persona: UserPersona) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  accessibilityMode: AccessibilityMode;
  setAccessibilityMode: (mode: AccessibilityMode) => void;
  lastAnalysis: ScamAnalysisResult | null;
  setLastAnalysis: (result: ScamAnalysisResult | null) => void;
  defenseProfiles: DefenseProfile[];
  updateDefenseProfile: (profileId: string, updates: Partial<DefenseProfile>) => void;
  pledges: CommunityPledge[];
  togglePledge: (pledgeId: string) => void;
  alerts: ScamAlert[];
  dismissAlert: (id: string) => void;
  globalBanner: string | null;
  setGlobalBanner: (msg: string | null) => void;
}
