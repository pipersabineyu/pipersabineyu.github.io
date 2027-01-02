import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { CaseVideo } from "../CaseVideo";
import { Gallery } from "./Gallery";

const showcases: Record<string, { name: string; description: string; poster?: string }> = {
  "claude": {
    name: "Anthropic · Claude Lenses",
    description: "One click brings the right expert methods to your draft. See what could change your decision, check the evidence, and choose what to revise.",
  },
  "stitch-ai": {
    name: "Stitch AI",
    description: "Tell your story out loud, then edit the video with words.",
    poster: "highlight.jpg",
  },
  "patreon": {
    name: "Patreon",
    description: "I designed the first in-product guide to sharing posts for free.",
    poster: "pigment.jpg",
  },
  "untitled": {
    name: "[untitled]",
    description: "Record a spark anywhere. Reopen the take with its beat and work on the lyrics later.",
  },
  notability: {
    name: "Notability @ GingerLabs",
    description: "Spot a mistake on a live class board and help everyone work through it.",
  },
  "digital-pool": {
    name: "Digital Pool",
    description: "Compare game formats and entry fees without opening every listing.",
  },
};

export function HomeExperience() {
  return (
    <Gallery>
      {projects.map(({ slug, cover, coverReel, title, comingSoon }) => {
        const { name, description, poster } = showcases[slug];
        const patreon = slug === "patreon";
        const mediaDir = patreon ? "self-serve-email-imports" : slug;
        const framing = poster && !patreon ? "story" : "full-bleed";
        const content = (
          <>
            <div className="frame">
              <div className="scene" data-project={slug}>
                {coverReel && (
                  <CaseVideo className="story" src={coverReel} poster={cover} loop muted playsInline aria-hidden="true" />
                )}
                {poster && <CaseVideo className={framing}
                  loop muted playsInline aria-hidden="true"
                  poster={`/media/${mediaDir}/${poster}`} src={`/media/${mediaDir}/${patreon ? "pigment" : "highlight"}.mp4`} />}
                {patreon && <Image className="patreon-mark" alt="" width={1826} height={620}
                  src="/media/self-serve-email-imports/patreon.svg" />}
              </div>
            </div>
            <h2>{title}</h2>
            <p>{name} · {description}</p>
          </>
        );
        return comingSoon ? (
          <div className="showcase" data-coming-soon="" key={slug} role="group" tabIndex={0}>
            {content}
          </div>
        ) : (
          <Link className="showcase" key={slug} href={`/work/${slug}`}>{content}</Link>
        );
      })}
    </Gallery>
  );
}
