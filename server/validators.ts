// ============================================================
// server/validators.ts
// Strict boundary type guards and input sanitization
// ============================================================

export function isFiniteNumber(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v);
}

export function sanitizeText(text: unknown, maxLen = 4000): string {
  if (typeof text !== 'string') return '';
  const controlCharPattern = new RegExp('[' + String.fromCharCode(0) + '-' + String.fromCharCode(31) + ']', 'g');
  return text.replace(controlCharPattern, ' ').trim().slice(0, maxLen);
}

export interface ValidatedChannel {
  channelId: string;
  channelName: string;
  riskIndex: number;
  urgencyScore: number;
  spoofingRate: number;
  financialLureRate: number;
  reportsPerHour: number;
  detectionConfidence: number;
  activeWaveAlert: boolean;
}

export function validateChannel(c: unknown): c is ValidatedChannel {
  if (typeof c !== 'object' || c === null) return false;
  const obj = c as Record<string, unknown>;

  if (typeof obj.channelId !== 'string' || obj.channelId.length === 0 || obj.channelId.length > 50) return false;
  if (typeof obj.channelName !== 'string' || obj.channelName.length === 0 || obj.channelName.length > 100) return false;
  if (!isFiniteNumber(obj.riskIndex) || obj.riskIndex < 0 || obj.riskIndex > 100) return false;
  if (!isFiniteNumber(obj.urgencyScore) || obj.urgencyScore < 0 || obj.urgencyScore > 100) return false;
  if (!isFiniteNumber(obj.spoofingRate) || obj.spoofingRate < 0 || obj.spoofingRate > 100) return false;
  if (!isFiniteNumber(obj.financialLureRate) || obj.financialLureRate < 0 || obj.financialLureRate > 100) return false;
  if (!isFiniteNumber(obj.reportsPerHour) || obj.reportsPerHour < 0 || obj.reportsPerHour > 100000) return false;
  if (!isFiniteNumber(obj.detectionConfidence) || obj.detectionConfidence < 0 || obj.detectionConfidence > 100) return false;

  return true;
}

export interface ValidatedPersona {
  id: string;
  name: string;
  subCategory: string;
  vulnerabilityLevel: string;
}

export function validatePersona(p: unknown): p is ValidatedPersona {
  if (typeof p !== 'object' || p === null) return false;
  const obj = p as Record<string, unknown>;

  if (typeof obj.id !== 'string' || obj.id.length === 0 || obj.id.length > 50) return false;
  if (typeof obj.name !== 'string' || obj.name.length === 0 || obj.name.length > 100) return false;
  if (typeof obj.subCategory !== 'string' || obj.subCategory.length === 0) return false;
  if (typeof obj.vulnerabilityLevel !== 'string' || obj.vulnerabilityLevel.length === 0) return false;

  return true;
}

export function validateScamContent(text: unknown): string | null {
  const clean = sanitizeText(text, 4000);
  return clean.length >= 6 ? clean : null;
}

export function validateUrlInput(text: unknown): string | null {
  const clean = sanitizeText(text, 500);
  return clean.length >= 4 ? clean : null;
}

export function validateAiUrlResponse(data: unknown): boolean {
  if (typeof data !== 'object' || data === null) return false;
  const obj = data as Record<string, unknown>;
  if (typeof obj.verdictSummary !== 'string' || obj.verdictSummary.length === 0) return false;
  if (!isFiniteNumber(obj.trustScore) || obj.trustScore < 0 || obj.trustScore > 100) return false;
  if (!Array.isArray(obj.verificationSteps) || obj.verificationSteps.length === 0) return false;
  if (!Array.isArray(obj.securityChecks) || obj.securityChecks.length === 0) return false;
  return true;
}
