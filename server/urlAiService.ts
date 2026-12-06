// ============================================================
// server/urlAiService.ts
// Gemini 3.1 Flash Lite URL & Website Inspector with forensic fallback
// ============================================================

import { generateGeminiText } from './geminiCaller';
import { validateAiUrlResponse, type ValidatedChannel } from './validators';

function getActiveApiKey(): string {
  if (process.env.NODE_ENV === 'test') return '';
  return (process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY || '').trim();
}

function buildUrlHeuristicReport(rawUrl: string, claimedBrand: string) {
  const normalized = rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : `https://${rawUrl}`;
  let host = rawUrl.toLowerCase();
  let pathname = '/';
  let isHttps = rawUrl.startsWith('https://');

  try {
    const parsed = new URL(normalized);
    host = parsed.hostname.toLowerCase();
    pathname = parsed.pathname.toLowerCase();
    isHttps = parsed.protocol === 'https:';
  } catch {
    // Malformed URL treated as high-risk
  }

  const hasIpHost = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
  const hasSuspiciousTld = /\.(xyz|top|click|tk|ml|ga|cf|buzz|icu|vip|work|loan)$/i.test(host);
  const hasManySubdomains = host.split('.').length >= 4;
  const hasHyphenSpoof = host.includes('-') && /(secure|verify|login|update|bank|support|account|pay|kyc)/i.test(host);
  const hasDigitSubstitution = /(paypa1|amaz0n|g00gle|micr0soft|app1e|netf1ix|hdfc-kyc|sbi-update)/i.test(host);
  const hasCredentialPath = /(login|verify|kyc|signin|password|claim|wallet|unlock|confirm)/i.test(pathname);
  const hasAtSign = rawUrl.includes('@');

  let trustScore = 92;
  if (!isHttps) trustScore -= 22;
  if (hasIpHost) trustScore -= 40;
  if (hasSuspiciousTld) trustScore -= 30;
  if (hasManySubdomains) trustScore -= 18;
  if (hasHyphenSpoof) trustScore -= 25;
  if (hasDigitSubstitution) trustScore -= 38;
  if (hasCredentialPath) trustScore -= 14;
  if (hasAtSign) trustScore -= 30;

  const brandClean = claimedBrand.trim().toLowerCase();
  const brandMismatch =
    brandClean.length >= 2 &&
    !host.endsWith(`${brandClean}.com`) &&
    !host.endsWith(`${brandClean}.org`) &&
    !host.endsWith(`${brandClean}.in`) &&
    !host.endsWith(`${brandClean}.gov`) &&
    !host.endsWith(`${brandClean}.co.in`);

  if (brandMismatch) trustScore -= 24;

  trustScore = Math.max(4, Math.min(98, trustScore));
  const riskLevel = trustScore >= 75 ? 'low' : trustScore >= 45 ? 'moderate' : 'critical';

  return {
    generatedAt: Date.now(),
    inspectedUrl: rawUrl,
    claimedBrand: claimedBrand || 'Unverified Sender',
    domainHost: host,
    trustScore,
    riskLevel,
    verdictSummary:
      trustScore < 45
        ? `Critical spoofing signals detected on "${host}". This link exhibits patterns strongly associated with credential-harvesting or fraudulent websites.`
        : trustScore < 75
        ? `Suspicious structural indicators found on "${host}". Verify the official domain independently before entering any personal or payment data.`
        : `No major structural red flags detected on "${host}", though you should still verify the sender and avoid entering sensitive credentials from unsolicited links.`,
    verificationSteps: [
      {
        stepNumber: 1,
        stage: 'Domain Anatomy Check',
        status: hasSuspiciousTld || hasIpHost || hasDigitSubstitution ? 'danger' : 'safe',
        detail: `Root host parsed as "${host}"`,
        guidance: hasSuspiciousTld || hasDigitSubstitution
          ? 'High-risk TLD or character-substitution lookalike detected.'
          : 'Host structure appears standard.',
      },
      {
        stepNumber: 2,
        stage: 'Transport & Redirect Safety',
        status: !isHttps || hasAtSign ? 'danger' : 'safe',
        detail: isHttps ? 'HTTPS protocol declared' : 'Unencrypted HTTP or @-obfuscation',
        guidance: isHttps
          ? 'Encrypted transport present (note: phishing sites also use HTTPS).'
          : 'Do not submit passwords or card numbers over insecure HTTP.',
      },
      {
        stepNumber: 3,
        stage: 'Brand Ownership Match',
        status: brandMismatch ? 'warning' : 'safe',
        detail: brandClean ? `Compared against "${claimedBrand}"` : 'No claimed brand specified',
        guidance: brandMismatch
          ? `Host does not match an official "${claimedBrand}" root domain.`
          : 'Confirm domain via an official bookmark or app.',
      },
      {
        stepNumber: 4,
        stage: 'Safe Next Action',
        status: trustScore < 55 ? 'danger' : 'safe',
        detail: trustScore < 55 ? 'Block & Report URL' : 'Proceed with Caution',
        guidance: trustScore < 55
          ? 'Close tab immediately and open the organization’s official app manually.'
          : 'Avoid entering OTPs or banking credentials unless initiated by you.',
      },
    ],
    securityChecks: [
      {
        checkId: 'https',
        checkLabel: 'Transport Encryption (HTTPS)',
        status: isHttps ? 'pass' : 'fail',
        riskRating: isHttps ? 'minimal' : 'severe',
        finding: isHttps ? 'Uses HTTPS transport' : 'Insecure HTTP transport detected',
        recommendation: isHttps ? 'Verify certificate owner matches the official brand.' : 'Never enter credentials on HTTP links.',
      },
      {
        checkId: 'typosquat',
        checkLabel: 'Typosquatting & Lookalike Check',
        status: hasDigitSubstitution || hasHyphenSpoof ? 'fail' : 'pass',
        riskRating: hasDigitSubstitution || hasHyphenSpoof ? 'severe' : 'minimal',
        finding: hasDigitSubstitution
          ? 'Lookalike character substitution detected (e.g. 1 for l, 0 for o)'
          : hasHyphenSpoof
          ? 'Hyphenated security-keyword spoofing detected'
          : 'No obvious typosquatting patterns found',
        recommendation: 'Type the official website address directly into your browser.',
      },
      {
        checkId: 'tld',
        checkLabel: 'Top-Level Domain Reputation',
        status: hasSuspiciousTld || hasIpHost ? 'fail' : 'pass',
        riskRating: hasSuspiciousTld || hasIpHost ? 'severe' : 'low',
        finding: hasIpHost
          ? 'Raw IP address used instead of registered domain'
          : hasSuspiciousTld
          ? 'Disposable or frequently abused TLD detected'
          : 'Standard TLD detected',
        recommendation: 'Major banks and government portals rarely operate on disposable TLDs.',
      },
      {
        checkId: 'brand',
        checkLabel: 'Claimed Brand Alignment',
        status: brandMismatch ? 'warn' : 'pass',
        riskRating: brandMismatch ? 'moderate' : 'minimal',
        finding: brandMismatch
          ? `Domain "${host}" does not match official "${claimedBrand}" domain`
          : 'No brand mismatch flagged',
        recommendation: 'Cross-check domain against official app or statement.',
      },
      {
        checkId: 'credential-path',
        checkLabel: 'Credential / KYC Harvesting Path',
        status: hasCredentialPath ? 'warn' : 'pass',
        riskRating: hasCredentialPath ? 'moderate' : 'low',
        finding: hasCredentialPath
          ? `Sensitive action keyword in path ("${pathname}")`
          : 'No credential-harvesting path keywords found',
        recommendation: 'Never sign in or complete KYC from an unsolicited link.',
      },
    ],
  };
}

function buildUrlPrompt(
  rawUrl: string,
  claimedBrand: string,
  channel: ValidatedChannel,
  language: string
): string {
  return `You are ScamShield AI, a cybersecurity threat intelligence analyst specializing in phishing URL and fake website detection.
Inspect the URL "${rawUrl}" (claimed brand/sender: "${claimedBrand || 'Unknown'}") reported via "${channel.channelName}" (channel risk index: ${channel.riskIndex}/100).
Response language: "${language}".

Return ONLY a strict valid JSON object with NO markdown fences matching this schema:
{
  "generatedAt": ${Date.now()},
  "inspectedUrl": "${rawUrl}",
  "claimedBrand": "${claimedBrand || 'Unknown'}",
  "domainHost": "extracted-host.tld",
  "trustScore": 22,
  "riskLevel": "critical",
  "verdictSummary": "Concise 2-sentence explanation in ${language} of why this URL appears risky or trustworthy.",
  "verificationSteps": [
    {
      "stepNumber": 1,
      "stage": "Domain Anatomy Check",
      "status": "danger",
      "detail": "Short finding",
      "guidance": "Clear actionable advice in ${language}"
    }
  ],
  "securityChecks": [
    {
      "checkId": "https",
      "checkLabel": "Transport Encryption (HTTPS)",
      "status": "fail",
      "riskRating": "severe",
      "finding": "Specific finding",
      "recommendation": "Actionable recommendation in ${language}"
    }
  ]
}
Include 4 verificationSteps (status in: "safe", "warning", "danger") and 5 securityChecks (status in: "pass", "warn", "fail"; riskRating in: "minimal", "low", "moderate", "severe").`;
}

export async function getAiUrlInspection(
  rawUrl: string,
  claimedBrand: string,
  channel: ValidatedChannel,
  cleanLang: string
): Promise<Record<string, unknown>> {
  const apiKey = getActiveApiKey();
  if (apiKey) {
    try {
      const prompt = buildUrlPrompt(rawUrl, claimedBrand, channel, cleanLang);
      const rawText = await generateGeminiText(apiKey, prompt, true);
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]) as Record<string, unknown>;
        if (validateAiUrlResponse(parsed)) {
          return parsed;
        }
      }
    } catch (err) {
      console.error('[AI URL INSPECTOR LOG] Falling back to forensic heuristic inspector:', err);
    }
  }
  return buildUrlHeuristicReport(rawUrl, claimedBrand);
}
