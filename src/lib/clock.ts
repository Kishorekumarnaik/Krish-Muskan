import { UNLOCK_AT_MS } from "./unlock";

/**
 * The clock that decides the midnight unlock.
 *
 * The website is a single file with no server behind it, so the time comes from the device
 * that opens the file. When the file is served from a website, that website's own clock is
 * checked as well. It can only move the time FORWARD: a slow device clock is corrected, while
 * an old cached reply is ignored. That way the surprise can never open late.
 */
let ahead = 0;

export const now = (): number => Date.now() + ahead;

export const isUnlockedNow = (): boolean => now() >= UNLOCK_AT_MS;

export async function checkHostClock(): Promise<void> {
  if (!/^https?:$/.test(window.location.protocol)) return; // opened as a local file: device clock only
  try {
    const started = Date.now();
    const res = await fetch(`${window.location.pathname}?clock=${started}`, { method: "HEAD", cache: "no-store" });
    const header = res.headers.get("date");
    const hostNow = header ? Date.parse(header) : NaN;
    if (!Number.isFinite(hostNow)) return;
    const deviceNow = (started + Date.now()) / 2;
    const difference = hostNow - deviceNow;
    // The header only has whole seconds, so small differences mean nothing.
    ahead = difference > 2000 ? difference : 0;
  } catch {
    /* offline or not allowed: the device clock is used */
  }
}
