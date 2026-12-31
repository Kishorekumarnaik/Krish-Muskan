import { readFile } from "node:fs/promises";
import { SITE_FILE, SITE_FILE_NAME } from "../site-file";

export const dynamic = "force-dynamic";

/** Downloads the one-file website instead of showing it. */
export async function GET() {
  try {
    return new Response(await readFile(SITE_FILE, "utf8"), {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Content-Disposition": `attachment; filename="${SITE_FILE_NAME}"`,
        "Cache-Control": "no-store, max-age=0",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return new Response("The website file has not been built yet. Run: node scripts/build-html.mjs", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}
