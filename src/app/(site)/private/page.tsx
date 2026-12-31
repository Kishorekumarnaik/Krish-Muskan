import type { Metadata } from "next";
import { PrivateRoom } from "@/components/private/PrivateArea";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Just Us Two",
  robots: { index: false, follow: false, nocache: true },
};

/**
 * "Behind Closed Doors". There is no password: the room opens for anyone with the link.
 * The private letter itself is never part of this page — it is fetched from
 * /api/private/letter, which only returns it once the server clock passes midnight IST.
 */
export default function PrivatePage() {
  return <PrivateRoom />;
}
