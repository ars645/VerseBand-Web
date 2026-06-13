import VerseExperience from "@/components/VerseExperience";
import verses from "@/data/verses.json";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function Home() {
  return <VerseExperience initialDateIso={new Date().toISOString()} verses={verses} />;
}
