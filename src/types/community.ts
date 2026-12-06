// ============================================================
// src/types/community.ts
// Defense Playbook, Community Pledges & Scam Alert Types
// ============================================================

export interface DefenseProfile {
  profileId: string;
  profileName: string;
  dailySuspiciousInteractions: number;
  activeControlScore: number; // 0-100
  hasTwoFactorAuth: boolean;
}

export interface DefensePlaybookTip {
  id: string;
  title: string;
  costEstimate: string;
  difficulty: 'Easy' | 'Intermediate';
  protectionGain: string;
  summary: string;
  steps: string[];
}

export interface CommunityPledge {
  id: string;
  title: string;
  category: 'verify-calls' | 'enable-2fa' | 'report-phishing' | 'protect-elders';
  description: string;
  currentParticipants: number;
  targetParticipants: number;
  scamsPreventedPerUser: number;
  fundsProtectedUsdPerUser: number;
  userPledged: boolean;
}

export interface ScamAlert {
  id: string;
  channel: string;
  severity: 'emergency' | 'warning';
  headline: string;
  instructions: string;
  timestamp: number;
}
