/** The private room now lives inside the one file; old links are sent there. */
export function GET() {
  return new Response(null, { status: 307, headers: { Location: "/#private" } });
}
