import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects";
import { CaseVideo } from "../CaseVideo";
import { Gallery } from "./Gallery";

const showcases: Record<string, { name: string; description: string; poster?: string }> = {
  "claude-lenses": {
    name: "Anthropic, Claude Lenses",
    description: "Two experts. One $2M decision. See what each would do with the same data.",
  },
  "stitch-ai": {
    name: "Stitch AI",
    description: "Tell your story out loud, then edit the video with words.",
    poster: "highlight.jpg",
  },
  "self-serve-email-imports": {
    name: "Patreon",
    description: "I designed the first in-product guide to sharing posts for free.",
    poster: "pigment.jpg",
  },
  "idle-songwriting": {
    name: "[untitled]",
    description: "Record a spark anywhere. Reopen the take with its beat and work on the lyrics later.",
  },
  notability: {
    name: "Notability Classrooms",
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
        const patreon = slug === "self-serve-email-imports";
        const framing = poster && !patreon ? "story" : "full-bleed";
        const content = (
          <>
            <div className="frame">
              <div className="scene" data-project={slug}>
                {coverReel && (
                  <>
                    <CaseVideo className="story" src={coverReel} poster={cover} loop muted playsInline aria-hidden="true" />
                    {slug !== "claude-lenses" && (
                      <CaseVideo className="story mobile-story" src={coverReel.replace(".mp4", "-mobile.mp4")}
                        poster={cover.replace(".jpg", "-mobile.jpg")} loop muted playsInline aria-hidden="true" />
                    )}
                  </>
                )}
                {framing === "story" && (
                  <CaseVideo className="story mobile-story" loop muted playsInline aria-hidden="true"
                    poster={`/media/${slug}/highlight-mobile.jpg`} src={`/media/${slug}/highlight-mobile.mp4`} />
                )}
                {poster && <CaseVideo className={framing}
                  loop muted playsInline aria-hidden="true"
                  poster={`/media/${slug}/${poster}`} src={`/media/${slug}/${patreon ? "pigment" : "highlight"}.mp4`} />}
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
