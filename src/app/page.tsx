import { HomeExperience } from "@/components/home/HomeExperience";

import type { Metadata } from "next";
import { profile } from "@/lib/profile";

const preview = {
  title: `${profile.name}, ${profile.title}`,
  description: profile.heroBio,
};

export const metadata: Metadata = {
  openGraph: preview,
  twitter: { ...preview, card: "summary" },
};

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <HomeExperience />
    </div>
  );
}
