// ============================================================
// src/lib/compute/urlHeuristics.ts
// Pure client-side structural URL risk estimator
// ============================================================

export interface QuickUrlAssessment {
  host: string;
  isHttps: boolean;
  hasSuspiciousTld: boolean;
  hasIpHost: boolean;
  hasLookalikePattern: boolean;
  quickRiskScore: number;
}

export function assessUrlStructure(rawUrl: string): QuickUrlAssessment {
  const trimmed = rawUrl.trim();
  const normalized = trimmed.startsWith('http://') || trimmed.startsWith('https://') ? trimmed : `https://${trimmed}`;

  let host = trimmed.toLowerCase();
  let isHttps = trimmed.startsWith('https://');

  try {
    const parsed = new URL(normalized);
    host = parsed.hostname.toLowerCase();
    isHttps = parsed.protocol === 'https:';
  } catch {
    // Keep raw host fallback
  }

  const hasIpHost = /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
  const hasSuspiciousTld = /\.(xyz|top|click|tk|ml|ga|cf|buzz|icu|vip|work|loan)$/i.test(host);
  const hasLookalikePattern =
    /(paypa1|amaz0n|g00gle|micr0soft|app1e|netf1ix)/i.test(host) ||
    (host.includes('-') && /(secure|verify|login|update|bank|kyc|support)/i.test(host));

  let score = 10;
  if (!isHttps) score += 20;
  if (hasIpHost) score += 35;
  if (hasSuspiciousTld) score += 28;
  if (hasLookalikePattern) score += 32;
  if (trimmed.includes('@')) score += 25;

  return {
    host,
    isHttps,
    hasSuspiciousTld,
    hasIpHost,
    hasLookalikePattern,
    quickRiskScore: Math.min(99, score),
  };
}
