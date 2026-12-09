import HomeExperience from "@/components/HomeExperience";
import { isChristmasClosed } from "@/lib/christmas-promotion";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return <HomeExperience initialPromotionClosed={isChristmasClosed(Date.now())} />;
}
