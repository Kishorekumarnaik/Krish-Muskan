import { isUnlockedNow } from "./clock";

/**
 * Everything the page needs lives in data blocks inside the HTML file itself:
 *
 *   #km-song, #km-img-*   the song and the background images (plain base64)
 *   #km-vault             both letters and the reveal words (scrambled)
 *   #km-photo             the one photograph (scrambled; empty until it is added)
 *
 * "Scrambled" means the bytes are mixed with a fixed pattern so that the words and the picture
 * cannot be read by opening the file in a text editor or by searching it. It is NOT encryption:
 * the pattern is in this file too, so a determined person could undo it. The functions below
 * simply refuse to unscramble anything before midnight IST on 1 January 2027.
 */

export type Bytes = Uint8Array<ArrayBuffer>;
export type Letter = { salutation: string; paragraphs: string[]; signOff: string; signature: string };
export type RevealMessages = { greeting: string; line: string; paragraph: string; final: string; signature: string };
type Sealed = { main: Letter; private: Letter; reveal: RevealMessages };

/* ------------------------------ helpers ------------------------------ */

export function base64ToBytes(text: string): Bytes {
  const binary = atob(text);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

export function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}

/** Mixes bytes with a fixed pattern. Doing it twice gives the original back. (Same code as in scripts/build-html.mjs.) */
function mask(bytes: Uint8Array): Bytes {
  let a = 0x4b4d2027;
  const out = new Uint8Array(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    out[i] = bytes[i] ^ ((t ^ (t >>> 14)) & 255);
  }
  return out;
}

const slot = (id: string): HTMLElement | null => document.getElementById(id);
const slotText = (id: string): string => slot(id)?.textContent?.trim() ?? "";
const slotMime = (id: string): string => slot(id)?.getAttribute("data-mime") || "application/octet-stream";

/* ------------------------------ open assets ------------------------------ */

export function assetDataUrl(id: string): string {
  const text = slotText(id);
  return text ? `data:${slotMime(id)};base64,${text}` : "";
}

export function assetBlobUrl(id: string): string | null {
  const text = slotText(id);
  return text ? URL.createObjectURL(new Blob([base64ToBytes(text)], { type: slotMime(id) })) : null;
}

/* ------------------------------ sealed until midnight ------------------------------ */

let sealed: Sealed | null = null;

/** Both letters and the reveal words. Throws before the unlock moment. */
export function openVault(): Sealed {
  if (!isUnlockedNow()) throw new Error("locked");
  if (!sealed) sealed = JSON.parse(new TextDecoder().decode(mask(base64ToBytes(slotText("km-vault"))))) as Sealed;
  return sealed;
}

export const hasPhoto = (): boolean => slotText("km-photo").length > 0;

/** The photograph, or null when none has been added. Throws before the unlock moment. */
export function photoBlob(): Blob | null {
  if (!isUnlockedNow()) throw new Error("locked");
  const text = slotText("km-photo");
  return text ? new Blob([mask(base64ToBytes(text))], { type: slot("km-photo")?.getAttribute("data-mime") || "image/jpeg" }) : null;
}

/* ------------------------------ adding the photograph ------------------------------ */

/** Detects the real image type from the first bytes instead of trusting the file name. */
export function sniffImage(b: Uint8Array): string | null {
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length > 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a && b[6] === 0x1a && b[7] === 0x0a) return "image/png";
  if (b.length > 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
  return null;
}

/** A new photograph, `null` to leave the photograph out, or "keep" to leave the file's photograph as it is. */
export type PhotoChoice = { bytes: Bytes; mime: string } | null | "keep";

/**
 * Makes a fresh copy of this very HTML file, with the chosen photograph sealed inside.
 * A web page cannot change the file it was opened from, so the copy is offered as a download.
 */
export function buildFile(photo: PhotoChoice): Blob {
  const copy = document.documentElement.cloneNode(true) as HTMLElement;
  const head = copy.querySelector("head");
  const body = copy.querySelector("body");
  const root = copy.querySelector("#km-root");
  const photoSlot = copy.querySelector("#km-photo");
  if (!head || !body || !root || !photoSlot) throw new Error("This page could not be copied.");

  // Put the copy back into the state the file was in before it was opened.
  for (const attribute of Array.from(copy.attributes)) if (attribute.name !== "lang") copy.removeAttribute(attribute.name);
  for (const attribute of Array.from(body.attributes)) body.removeAttribute(attribute.name);
  for (const parent of [head, body]) {
    // Anything without our mark was added while the page was open (for example by a browser extension).
    for (const child of Array.from(parent.children)) if (!child.hasAttribute("data-km")) child.remove();
  }
  root.innerHTML = "";

  if (photo !== "keep") {
    photoSlot.textContent = photo ? bytesToBase64(mask(photo.bytes)) : "";
    photoSlot.setAttribute("data-mime", photo ? photo.mime : "");
  }
  return new Blob(["<!DOCTYPE html>\n", copy.outerHTML, "\n"], { type: "text/html;charset=utf-8" });
}
