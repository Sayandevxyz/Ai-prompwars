// ============================================================
// src/lib/constants/community.ts
// Default Community Scam Watch Pledges & Active Scam Wave Alerts
// ============================================================

import type { CommunityPledge, ScamAlert } from '@/types';

export const DEFAULT_PLEDGES: CommunityPledge[] = [
  {
    id: 'pledge-verify-calls',
    title: 'Verify Before Clicking or Paying',
    category: 'verify-calls',
    description: 'Commit to independently verifying every urgent bank, tax, or delivery request via official apps before taking action.',
    currentParticipants: 312,
    targetParticipants: 500,
    scamsPreventedPerUser: 4,
    fundsProtectedUsdPerUser: 320,
    userPledged: false,
  },
  {
    id: 'pledge-enable-2fa',
    title: 'Enable Passkeys & 2FA Everywhere',
    category: 'enable-2fa',
    description: 'Lock down primary email, banking, and social accounts with phishing-resistant 2FA or Passkeys.',
    currentParticipants: 248,
    targetParticipants: 400,
    scamsPreventedPerUser: 6,
    fundsProtectedUsdPerUser: 480,
    userPledged: false,
  },
  {
    id: 'pledge-report-phishing',
    title: 'Report Phishing Links & Scam Numbers',
    category: 'report-phishing',
    description: 'Report suspicious SMS, emails, and fake storefronts to block scam domains before neighbors get targeted.',
    currentParticipants: 189,
    targetParticipants: 350,
    scamsPreventedPerUser: 5,
    fundsProtectedUsdPerUser: 260,
    userPledged: false,
  },
  {
    id: 'pledge-protect-elders',
    title: 'Weekly Senior Digital Safety Check-In',
    category: 'protect-elders',
    description: 'Help elderly relatives review suspicious texts, set up a family safe-word, and block remote-access scam apps.',
    currentParticipants: 164,
    targetParticipants: 300,
    scamsPreventedPerUser: 7,
    fundsProtectedUsdPerUser: 650,
    userPledged: false,
  },
];

export const DEFAULT_ALERTS: ScamAlert[] = [
  {
    id: 'alert-kyc-wave',
    channel: 'SMS & WhatsApp Scams',
    severity: 'emergency',
    headline: 'Active Bank KYC Suspension Smishing Wave (Risk 84/100)',
    instructions: 'Do not click shortened or .xyz KYC links. Banks never suspend accounts via SMS links or ask for OTPs.',
    timestamp: Date.now(),
  },
  {
    id: 'alert-invoice-bec',
    channel: 'Phishing Emails',
    severity: 'warning',
    headline: 'Spoofed Parcel & Invoice Attachment Campaign Detected',
    instructions: 'Inspect sender domains carefully before downloading PDFs or entering credentials on redirected login pages.',
    timestamp: Date.now() - 1800000,
  },
];
