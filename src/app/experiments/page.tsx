import type { Metadata } from "next";
import { ExperimentsGallery } from "@/components/ExperimentsGallery";
import { profile } from "@/lib/profile";

export const metadata: Metadata = { title: `Experiments — ${profile.name}` };

export default function ExperimentsPage() {
  return <ExperimentsGallery />;
}
