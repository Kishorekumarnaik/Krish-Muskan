/**
 * The single authoritative unlock moment for every protected surprise
 * (main letter, private letter, couple photograph, midnight celebration).
 *
 *   2027-01-01 00:00:00 Asia/Kolkata (IST, UTC+05:30)
 *   === 2026-12-31T18:30:00.000Z
 *
 * India does not observe daylight-saving time, so the fixed +05:30 offset is exact.
 * The value is an absolute instant (epoch milliseconds): the server compares it with
 * its own clock, so neither the visitor's time zone nor the server's time zone matters.
 */
export const UNLOCK_TIMEZONE = "Asia/Kolkata";
export const UNLOCK_AT_ISO = "2027-01-01T00:00:00+05:30";
export const UNLOCK_AT_MS = Date.parse(UNLOCK_AT_ISO);

export function isUnlockedAt(nowMs: number): boolean {
  return nowMs >= UNLOCK_AT_MS;
}
