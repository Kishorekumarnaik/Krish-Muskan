import { createRoot } from "react-dom/client";
import { PrivateRoom } from "@/components/private/PrivateArea";
import Setup from "@/components/setup/Setup";
import AmbientCanvas from "@/components/site/AmbientCanvas";
import { ExperienceProvider, useExperience } from "@/components/site/experience";
import HomeExperience from "@/components/site/HomeExperience";
import MusicPlayer from "@/components/site/MusicPlayer";
import { MILESTONES, SITE_TEXTS } from "@/lib/content";
import { UNLOCK_AT_MS } from "@/lib/unlock";
import { assetBlobUrl, assetDataUrl } from "@/lib/vault";

/**
 * Entry point of the one-file website. scripts/build-html.mjs bundles this file and everything
 * it imports into public/for-muskan.html, next to the styles, fonts, images, song and letters.
 */
function Screens() {
  const { view } = useExperience();
  return (
    <>
      <div className="site-root">
        {view === "setup" ? <Setup /> : view === "private" ? <PrivateRoom /> : <HomeExperience texts={SITE_TEXTS} milestones={MILESTONES} />}
      </div>
      <AmbientCanvas />
      <MusicPlayer />
    </>
  );
}

const container = document.getElementById("km-root");
if (container) {
  // The song is prepared before anything is drawn, so it can start on her very first tap.
  let song: string | null = null;
  try {
    song = assetBlobUrl("km-song");
  } catch {
    song = assetDataUrl("km-song") || null;
  }
  createRoot(container).render(
    <ExperienceProvider
      music={{ url: song, title: SITE_TEXTS.songTitle, artist: SITE_TEXTS.songArtist, fallback: () => assetDataUrl("km-song") }}
      unlockAt={UNLOCK_AT_MS}
    >
      <Screens />
    </ExperienceProvider>,
  );
}
