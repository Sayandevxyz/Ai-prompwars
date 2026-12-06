// ============================================================
// src/lib/compute/asserts.ts
// Pure finite-number and range assertion helpers
// ============================================================

export function assertFinite(value: number, name: string): void {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new RangeError(`Expected finite number for ${name}, received ${String(value)}`);
  }
}

export function clamp(value: number, min: number, max: number): number {
  assertFinite(value, 'value');
  return Math.min(max, Math.max(min, value));
}
