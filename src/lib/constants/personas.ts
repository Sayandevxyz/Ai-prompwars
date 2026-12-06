// ============================================================
// src/lib/constants/personas.ts
// Protection Personas & Sample Scam Presets for 1-Click Testing
// ============================================================

import type { UserPersona, SampleScamPreset } from '@/types';

export const DEFAULT_PERSONAS: UserPersona[] = [
  {
    id: 'senior-citizen',
    name: 'Senior Citizen',
    subCategory: 'Pension & Banking Protection',
    vulnerabilityLevel: 'high',
    description: 'High exposure to fake bank KYC freezes, tech-support remote-access calls, and relative impersonation scams.',
  },
  {
    id: 'upi-banking-user',
    name: 'Banking & UPI User',
    subCategory: 'Digital Payments',
    vulnerabilityLevel: 'high',
    description: 'Frequently targeted by fake refund collect-requests, spoofed bank login links, and urgent OTP coercion.',
  },
  {
    id: 'online-shopper',
    name: 'Online Shopper',
    subCategory: 'E-Commerce & Delivery',
    vulnerabilityLevel: 'moderate',
    description: 'Targeted by fake courier customs fees, cloned discount storefronts, and fraudulent cashback offers.',
  },
  {
    id: 'job-seeker',
    name: 'Job Seeker',
    subCategory: 'Career & Freelance',
    vulnerabilityLevel: 'high',
    description: 'Vulnerable to prepaid task scams, fake HR interview fees, and fraudulent remote job offers on messaging apps.',
  },
  {
    id: 'small-business',
    name: 'Small Business Owner',
    subCategory: 'Business Email & Invoices',
    vulnerabilityLevel: 'moderate',
    description: 'Targeted by Business Email Compromise (BEC), spoofed vendor wire changes, and fake tax compliance notices.',
  },
  {
    id: 'student-creator',
    name: 'Student / Digital Creator',
    subCategory: 'Social Media & Crypto',
    vulnerabilityLevel: 'standard',
    description: 'Targeted by fake brand sponsorships, account verification phishing, and crypto giveaway traps.',
  },
];

export const SAMPLE_SCAM_PRESETS: SampleScamPreset[] = [
  {
    id: 'preset-kyc-sms',
    label: 'Fake Bank KYC SMS',
    contentType: 'message',
    sampleText:
      'URGENT: Your bank account will be suspended within 2 hours due to incomplete KYC. Verify your identity immediately and submit your OTP at http://sbi-kyc-update.xyz/verify to avoid permanent block.',
  },
  {
    id: 'preset-phish-email',
    label: 'Spoofed PayPal Email',
    contentType: 'email',
    sampleText:
      'Final Notice: Unusual sign-in detected on your PayPal account. Your funds are locked. Click https://paypa1-secure-login.top/confirm to verify your password and card number within 24 hours.',
  },
  {
    id: 'preset-fake-offer',
    label: 'Crypto & Prize Offer',
    contentType: 'offer',
    sampleText:
      'Congratulations! You won a $5,000 guaranteed profit crypto giveaway! Claim now by sending 100 USDT verification deposit or installing our quick support APK.',
  },
  {
    id: 'preset-safe-msg',
    label: 'Safe Official Receipt',
    contentType: 'email',
    sampleText:
      'Thank you for your order #48291. Your monthly library newsletter is ready. No action is needed. To manage preferences, open the official app directly.',
  },
];
