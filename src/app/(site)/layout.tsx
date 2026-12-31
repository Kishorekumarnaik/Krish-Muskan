import type { ReactNode } from "react";
import AmbientCanvas from "@/components/site/AmbientCanvas";
import { ExperienceProvider } from "@/components/site/experience";
import MusicPlayer from "@/components/site/MusicPlayer";
import { SITE_TEXTS, SONG_URL } from "@/lib/content";
import { isUnlockedAt, UNLOCK_AT_MS } from "@/lib/unlock";

export const dynamic = "force-dynamic";

/**
 * Shared shell for the love story and the private room. It stays mounted while moving
 * between the two, so the song keeps playing without restarting.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  const now = Date.now();
  return (
    <ExperienceProvider
      music={{ url: SONG_URL, title: SITE_TEXTS.songTitle, artist: SITE_TEXTS.songArtist }}
      serverNow={now}
      unlockAt={UNLOCK_AT_MS}
      initialUnlocked={isUnlockedAt(now)}
    >
      <div className="site-root">{children}</div>
      <AmbientCanvas />
      <MusicPlayer />
    </ExperienceProvider>
  );
}
