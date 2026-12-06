// ============================================================
// src/lib/constants/playbook.ts
// Personal Defense Profiles & Zero-Cost Scam Defense Playbook
// ============================================================

import type { DefenseProfile, DefensePlaybookTip } from '@/types';

export const DEFAULT_DEFENSE_PROFILES: DefenseProfile[] = [
  {
    profileId: 'personal-banking',
    profileName: 'Personal Banking & UPI',
    dailySuspiciousInteractions: 8,
    activeControlScore: 60,
    hasTwoFactorAuth: true,
  },
  {
    profileId: 'work-email',
    profileName: 'Work Email & Invoices',
    dailySuspiciousInteractions: 16,
    activeControlScore: 70,
    hasTwoFactorAuth: true,
  },
  {
    profileId: 'shopping-social',
    profileName: 'Shopping & Social Media',
    dailySuspiciousInteractions: 12,
    activeControlScore: 45,
    hasTwoFactorAuth: false,
  },
  {
    profileId: 'family-seniors',
    profileName: 'Family & Senior Devices',
    dailySuspiciousInteractions: 6,
    activeControlScore: 35,
    hasTwoFactorAuth: false,
  },
];

export const DEFENSE_PLAYBOOK_TIPS: DefensePlaybookTip[] = [
  {
    id: 'tip-passkey-2fa',
    title: 'Passkey & App-Based 2FA Lockdown',
    costEstimate: 'Free',
    difficulty: 'Easy',
    protectionGain: '+92% Account Takeover Prevention',
    summary: 'Replace SMS codes with hardware-backed Passkeys or an authenticator app so phishing sites cannot replay your login.',
    steps: [
      'Open Security settings on your primary email and banking apps.',
      'Enable Passkeys or an Authenticator app (TOTP) instead of SMS-only 2FA.',
      'Store recovery backup codes offline in a secure physical location.',
    ],
  },
  {
    id: 'tip-callback-rule',
    title: 'The Official-Channel Callback Rule',
    costEstimate: 'Free',
    difficulty: 'Easy',
    protectionGain: '+98% Impersonation Defense',
    summary: 'Never trust caller ID, WhatsApp profile photos, or embedded links when someone claims an account or relative is in trouble.',
    steps: [
      'Hang up or ignore links in any urgent bank, police, or courier message.',
      'Look up the official number on the back of your debit/credit card or official app.',
      'Initiate a fresh call or open your bookmarked app directly to confirm.',
    ],
  },
  {
    id: 'tip-url-anatomy',
    title: '3-Second URL Anatomy Inspection',
    costEstimate: 'Free',
    difficulty: 'Easy',
    protectionGain: '+85% Phishing Link Detection',
    summary: 'Read every URL right-to-left before the first single slash (/) to spot fake subdomains and lookalike TLDs.',
    steps: [
      'Locate the first single "/" after "https://" and read the domain immediately to its left.',
      'Watch for hyphenated bait like "bank-secure-kyc.xyz" or digit swaps like "paypa1".',
      'Remember: a padlock (HTTPS) only encrypts traffic — phishing sites use HTTPS too.',
    ],
  },
  {
    id: 'tip-family-safeword',
    title: 'Family Emergency Safe-Word Protocol',
    costEstimate: 'Free',
    difficulty: 'Intermediate',
    protectionGain: '+95% AI Voice & Relative Scam Shield',
    summary: 'Agree on a private family code phrase to instantly defeat AI voice-cloning and urgent money-transfer impersonators.',
    steps: [
      'Choose a memorable phrase shared only in person with parents and close family.',
      'If a panicked call or message asks for urgent money, demand the safe-word first.',
      'Never share OTPs, install AnyDesk/TeamViewer, or pay fines via gift cards or crypto.',
    ],
  },
];
