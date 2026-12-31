import HomeExperience from "@/components/site/HomeExperience";
import { MILESTONES, SITE_TEXTS } from "@/lib/content";

export const dynamic = "force-dynamic";

/**
 * Only public content is rendered here. The two letters, the reveal words and the
 * photograph are never part of this page: they are fetched from time-locked API routes.
 */
export default function HomePage() {
  return <HomeExperience texts={SITE_TEXTS} milestones={MILESTONES} />;
}
