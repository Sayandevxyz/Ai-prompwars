// ============================================================
// server/aiService.ts
// Server-side Gemini 3.1 Flash Lite scam analyzer & advisory gateway
// with deterministic forensic heuristic fallback
// ============================================================

import { generateGeminiText } from './geminiCaller';
import type { ValidatedChannel, ValidatedPersona } from './validators';

function getActiveApiKey(): string {
  if (process.env.NODE_ENV === 'test') return '';
  return (process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY || '').trim();
}

interface HeuristicFlag {
  id: string;
  signal: string;
  severity: 'critical' | 'high' | 'moderate' | 'low';
  matchedExcerpt: string;
  explanation: string;
  safeAction: string;
}

function runHeuristicScan(content: string, contentType: string, persona: ValidatedPersona, language: string) {
  const lower = content.toLowerCase();
  const flags: HeuristicFlag[] = [];
  let riskScore = 10;

  const urgencyMatch = content.match(/\b(urgent|immediately|24 hours|suspended|blocked|expire|final notice|act now|locked|within \d+ (hours?|mins?))\b/i);
  if (urgencyMatch) {
    riskScore += 24;
    flags.push({
      id: 'flag-urgency',
      signal: 'Artificial Urgency & Panic Coercion',
      severity: 'high',
      matchedExcerpt: urgencyMatch[0],
      explanation: 'Scammers manufacture artificial deadlines to trigger panic so you bypass critical thinking and act before verifying.',
      safeAction: 'Pause for 5 minutes and verify the claim independently through an official app or phone number.',
    });
  }

  const credentialMatch = content.match(/\b(otp|password|pin|cvv|kyc|verify your account|login|confirm identity|ssn|pan card|aadhaar|bank details|card number)\b/i);
  if (credentialMatch) {
    riskScore += 28;
    flags.push({
      id: 'flag-credentials',
      signal: 'Sensitive Credential / OTP Harvesting',
      severity: 'critical',
      matchedExcerpt: credentialMatch[0],
      explanation: 'Legitimate banks, government agencies, and platforms never ask for OTPs, PINs, or passwords via links or unsolicited messages.',
      safeAction: 'Never share OTPs, passwords, or KYC documents via links or chat. Open the official app directly.',
    });
  }

  const lureMatch = content.match(/\b(won|winner|lottery|prize|claim now|free gift|guaranteed profit|double your|cashback|inheritance|100% return|crypto giveaway|part-time job)\b/i);
  if (lureMatch) {
    riskScore += 25;
    flags.push({
      id: 'flag-lure',
      signal: 'Too-Good-To-Be-True Financial Lure',
      severity: 'high',
      matchedExcerpt: lureMatch[0],
      explanation: 'Unsolicited windfalls, guaranteed investment returns, and upfront-fee rewards are hallmark bait for advance-fee and task scams.',
      safeAction: 'Disregard unsolicited prize or profit claims; never pay a processing or verification fee to unlock funds.',
    });
  }

  const linkMatch = content.match(/https?:\/\/[^\s]+|(?:[a-z0-9-]+\.(?:xyz|top|click|tk|ml|ga|cf|buzz|live|info|icu|vip)(?:\/[^\s]*)?)/i);
  if (linkMatch) {
    const urlStr = linkMatch[0];
    const isSuspiciousTld = /\.(xyz|top|click|tk|ml|ga|cf|buzz|icu|vip)\b/i.test(urlStr) || urlStr.startsWith('http://') || /\b(bit\.ly|tinyurl|t\.co|rb\.gy)\b/i.test(urlStr);
    if (isSuspiciousTld) {
      riskScore += 26;
      flags.push({
        id: 'flag-link',
        signal: 'Suspicious or Obfuscated Link',
        severity: 'critical',
        matchedExcerpt: urlStr.slice(0, 60),
        explanation: 'The embedded link uses an insecure HTTP connection, URL shortener, or high-risk disposable domain commonly used in phishing.',
        safeAction: 'Do not click the link. Inspect it in the Link & Website Inspector tab or navigate to the official domain manually.',
      });
    } else {
      riskScore += 8;
      flags.push({
        id: 'flag-link-check',
        signal: 'External Link Present',
        severity: 'moderate',
        matchedExcerpt: urlStr.slice(0, 60),
        explanation: 'Always verify that the root domain exactly matches the organization before signing in.',
        safeAction: 'Hover over or inspect the URL in the Website Inspector before visiting.',
      });
    }
  }

  const remoteMatch = content.match(/\b(anydesk|teamviewer|quick support|screen share|install app|apk|gift card|wire transfer|usdt|bitcoin)\b/i);
  if (remoteMatch) {
    riskScore += 26;
    flags.push({
      id: 'flag-coercion',
      signal: 'Remote-Access or Irreversible Payment Demand',
      severity: 'critical',
      matchedExcerpt: remoteMatch[0],
      explanation: 'Requests to install remote-control apps or pay via gift cards/crypto are almost exclusively social-engineering scams.',
      safeAction: 'Disconnect immediately. Never install remote-access software or pay with gift cards/crypto for support or fines.',
    });
  }

  const clampedRisk = Math.min(99, Math.max(5, riskScore));

  let verdict: 'safe' | 'suspicious' | 'high-risk' | 'critical-scam' = 'safe';
  if (clampedRisk >= 75) verdict = 'critical-scam';
  else if (clampedRisk >= 55) verdict = 'high-risk';
  else if (clampedRisk >= 30) verdict = 'suspicious';

  if (flags.length === 0) {
    flags.push({
      id: 'flag-clean',
      signal: 'No High-Risk Scam Triggers Detected',
      severity: 'low',
      matchedExcerpt: content.slice(0, 48),
      explanation: 'The text does not contain common urgency coercion, OTP harvesting, or suspicious link indicators.',
      safeAction: 'Still verify sender identity independently before sharing any personal or payment information.',
    });
  }

  let scamCategory = 'Benign / Low-Risk Communication';
  if (clampedRisk >= 30) {
    if (lower.includes('otp') || lower.includes('kyc') || lower.includes('bank')) scamCategory = 'Credential & Banking Phishing';
    else if (lower.includes('won') || lower.includes('prize') || lower.includes('crypto')) scamCategory = 'Fake Offer / Advance-Fee Scam';
    else if (lower.includes('anydesk') || lower.includes('support')) scamCategory = 'Tech-Support Social Engineering';
    else if (contentType === 'url') scamCategory = 'Fraudulent Website / Spoofed Link';
    else scamCategory = 'Phishing / Social-Engineering Attempt';
  }

  return {
    generatedAt: Date.now(),
    persona: persona.name,
    contentType,
    language,
    riskScore: clampedRisk,
    verdict,
    scamCategory,
    primaryTactic: flags[0].signal,
    confidencePercent: clampedRisk >= 55 ? 94 : clampedRisk >= 30 ? 82 : 88,
    plainLanguageSummary:
      verdict === 'safe'
        ? `No strong scam indicators were found for this ${contentType}. Continue practicing standard verification hygiene.`
        : `High likelihood of a ${scamCategory.toLowerCase()} targeting ${persona.name} profiles. Multiple manipulation patterns were detected — do not click links, reply, or share credentials.`,
    redFlags: flags,
    actionableGuidance: [
      'Do not click any embedded links, scan unknown QR codes, or download attachments from this sender.',
      'Verify the claim independently by opening the official website/app or calling the number on the back of your card.',
      'Block the sender and report the message to your email/SMS provider or national cybercrime helpline.',
      `If you already shared details, change passwords immediately, enable 2FA/Passkeys, and alert your bank (${persona.name} protection protocol).`,
    ],
  };
}

export async function getAiScamAnalysis(
  content: string,
  contentType: string,
  persona: ValidatedPersona,
  cleanLang: string
) {
  const apiKey = getActiveApiKey();
  if (apiKey) {
    try {
      const prompt = `You are ScamShield AI, an expert cybersecurity analyst and digital scam prevention educator.
Analyze the following ${contentType} submitted by a "${persona.name}" (${persona.subCategory}, vulnerability: ${persona.vulnerabilityLevel}).
Response language: "${cleanLang}".
Content to analyze:
"""
${content}
"""

Return ONLY a strict valid JSON object with NO markdown fences matching this schema:
{
  "generatedAt": ${Date.now()},
  "persona": "${persona.name}",
  "contentType": "${contentType}",
  "language": "${cleanLang}",
  "riskScore": 85,
  "verdict": "critical-scam",
  "scamCategory": "Credential & Banking Phishing",
  "primaryTactic": "Artificial Urgency & Panic Coercion",
  "confidencePercent": 95,
  "plainLanguageSummary": "Clear 2-sentence explanation of why this content appears risky or safe.",
  "redFlags": [
    {
      "id": "flag-1",
      "signal": "Signal name",
      "severity": "critical",
      "matchedExcerpt": "Short quote from input",
      "explanation": "Plain-language explanation of the risk",
      "safeAction": "Specific immediate safe action"
    }
  ],
  "actionableGuidance": ["Step 1", "Step 2", "Step 3", "Step 4"]
}
verdict must be one of: "safe", "suspicious", "high-risk", "critical-scam".
severity must be one of: "critical", "high", "moderate", "low".`;

      const rawText = await generateGeminiText(apiKey, prompt, true);
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]) as Record<string, unknown>;
        if (typeof parsed.riskScore === 'number' && Array.isArray(parsed.redFlags)) {
          return parsed;
        }
      }
    } catch (err) {
      console.error('[AI GATEWAY LOG] Scam analysis fallback triggered:', err);
    }
  }
  return runHeuristicScan(content, contentType, persona, cleanLang);
}

export async function getScamAdvisoryText(channel: ValidatedChannel, cleanLang: string): Promise<string> {
  const apiKey = getActiveApiKey();
  if (apiKey) {
    try {
      const prompt = `You are ScamShield AI public cyber-safety broadcaster. Generate an urgent 2-sentence public digital scam alert in language "${cleanLang}" for the "${channel.channelName}" channel reporting Risk Index ${channel.riskIndex}/100 (${channel.reportsPerHour} reports/hr, active wave: ${channel.activeWaveAlert}). Focus on verifying senders, avoiding links/OTPs, and protecting vulnerable family members. Return ONLY the advisory text.`;
      const text = (await generateGeminiText(apiKey, prompt)).trim();
      if (text) return text;
    } catch (err) {
      console.error('[AI ADVISORY LOG] Falling back to default scam advisory:', err);
    }
  }
  return `URGENT SCAM ALERT (${channel.channelName}): Active scam risk is ${channel.riskIndex}/100 with ${channel.reportsPerHour} incidents/hour reported. Do not click unverified links, never share OTPs or banking PINs, and warn elderly family members to confirm urgent requests via official phone numbers.`;
}
