// ============================================================
// src/context/AppContext.tsx
// Cross-cutting global state management (Language, Channels, Tabs, Pledges)
// ============================================================
/* oxlint-disable react/only-export-components */

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import {
  TabId,
  Language,
  AccessibilityMode,
  type ThreatChannel,
  type UserPersona,
  type ScamAnalysisResult,
  type DefenseProfile,
  type CommunityPledge,
  type ScamAlert,
} from '@/types';
import {
  DEFAULT_CHANNELS,
  DEFAULT_PERSONAS,
  DEFAULT_ALERTS,
} from '@/lib/constants';
import { storageService } from '@/services/storageService';
import type { AppContextValue } from './types';

const AppContext = createContext<AppContextValue | null>(null);

export function AppContextProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTabState] = useState<TabId>(TabId.Dashboard);
  const [channels, setChannels] = useState<ThreatChannel[]>(() => storageService.getChannels());
  const [selectedChannelId, setSelectedChannelIdState] = useState<string>(() => storageService.getSelectedChannelId());
  const [activePersona, setActivePersonaState] = useState<UserPersona>(() => storageService.getActivePersona());
  const [language, setLanguageState] = useState<Language>(Language.English);
  const [accessibilityMode, setAccessibilityModeState] = useState<AccessibilityMode>(AccessibilityMode.Standard);
  const [lastAnalysis, setLastAnalysisState] = useState<ScamAnalysisResult | null>(() => storageService.getLastAnalysis());
  const [defenseProfiles, setDefenseProfiles] = useState<DefenseProfile[]>(() => storageService.getDefenseProfiles());
  const [pledges, setPledges] = useState<CommunityPledge[]>(() => storageService.getPledges());
  const [alerts, setAlerts] = useState<ScamAlert[]>(DEFAULT_ALERTS);
  const [globalBanner, setGlobalBanner] = useState<string | null>(null);

  const selectedChannel = useMemo(() => {
    return channels.find((c) => c.channelId === selectedChannelId) || channels[0] || DEFAULT_CHANNELS[0];
  }, [channels, selectedChannelId]);

  const setActiveTab = useCallback((tab: TabId) => {
    setActiveTabState(tab);
  }, []);

  const setSelectedChannelId = useCallback((id: string) => {
    setSelectedChannelIdState(id);
    storageService.saveSelectedChannelId(id);
  }, []);

  const updateChannel = useCallback((channelId: string, updates: Partial<ThreatChannel>) => {
    setChannels((prev) => {
      const next = prev.map((c) => (c.channelId === channelId ? { ...c, ...updates, lastUpdated: Date.now() } : c));
      storageService.saveChannels(next);
      return next;
    });
  }, []);

  const setActivePersona = useCallback((persona: UserPersona) => {
    setActivePersonaState(persona);
    storageService.saveActivePersona(persona);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('dir', lang === Language.Arabic ? 'rtl' : 'ltr');
      document.documentElement.setAttribute('lang', lang);
    }
  }, []);

  const setAccessibilityMode = useCallback((mode: AccessibilityMode) => {
    setAccessibilityModeState(mode);
  }, []);

  const setLastAnalysis = useCallback((result: ScamAnalysisResult | null) => {
    setLastAnalysisState(result);
    if (result) storageService.saveLastAnalysis(result);
  }, []);

  const updateDefenseProfile = useCallback((profileId: string, updates: Partial<DefenseProfile>) => {
    setDefenseProfiles((prev) => {
      const next = prev.map((p) => (p.profileId === profileId ? { ...p, ...updates } : p));
      storageService.saveDefenseProfiles(next);
      return next;
    });
  }, []);

  const togglePledge = useCallback((pledgeId: string) => {
    setPledges((prev) => {
      const next = prev.map((p) => {
        if (p.id === pledgeId) {
          const userPledged = !p.userPledged;
          return {
            ...p,
            userPledged,
            currentParticipants: userPledged ? p.currentParticipants + 1 : Math.max(0, p.currentParticipants - 1),
          };
        }
        return p;
      });
      storageService.savePledges(next);
      return next;
    });
  }, []);

  const dismissAlert = useCallback((id: string) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      activeTab,
      setActiveTab,
      channels,
      selectedChannelId,
      selectedChannel,
      setSelectedChannelId,
      updateChannel,
      personas: DEFAULT_PERSONAS,
      activePersona,
      setActivePersona,
      language,
      setLanguage,
      accessibilityMode,
      setAccessibilityMode,
      lastAnalysis,
      setLastAnalysis,
      defenseProfiles,
      updateDefenseProfile,
      pledges,
      togglePledge,
      alerts,
      dismissAlert,
      globalBanner,
      setGlobalBanner,
    }),
    [
      activeTab,
      setActiveTab,
      channels,
      selectedChannelId,
      selectedChannel,
      setSelectedChannelId,
      updateChannel,
      activePersona,
      setActivePersona,
      language,
      setLanguage,
      accessibilityMode,
      setAccessibilityMode,
      lastAnalysis,
      setLastAnalysis,
      defenseProfiles,
      updateDefenseProfile,
      pledges,
      togglePledge,
      alerts,
      dismissAlert,
      globalBanner,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
}
