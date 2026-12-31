import { readFile } from "node:fs/promises";
import { SITE_FILE } from "./site-file";

export const dynamic = "force-dynamic";

const HEADERS = {
  "Content-Type": "text/html; charset=utf-8",
  "Cache-Control": "no-store, max-age=0",
  "X-Robots-Tag": "noindex",
};

/** Serves the one-file website exactly as it is on disk. */
export async function GET() {
  try {
    return new Response(await readFile(SITE_FILE, "utf8"), { headers: HEADERS });
  } catch {
    return new Response("The website file has not been built yet. Run: node scripts/build-html.mjs", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

/** The page asks for this to read the host's clock; no need to send the file for that. */
export function HEAD() {
  return new Response(null, { headers: HEADERS });
}
