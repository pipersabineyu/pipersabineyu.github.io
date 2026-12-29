import type { PoolExample } from "@/components/PoolExamples";

export type ProjectSection = {
  classroom?: boolean;
  recording?: boolean;
  poolExample?: PoolExample;
  heading: string;
  body?: string[];
  // "quote" renders as a centered pull-quote break instead of a normal
  // section. "challenges"/"insights" both render `cards` as a numbered
  // grid after any intro body copy — the same visual device, used for two
  // different narrative beats: distinct problems ("challenges") vs.
  // distinct things learned about the landscape before designing anything
  // ("insights") — surfacing several at once instead of one long paragraph.
  kind?: "quote" | "challenges" | "insights";
  quote?: string;
  cards?: { title: string; body: string }[];
  // Short label for the left-side section nav (CaseStudyNav). Non-quote
  // sections fall back to `heading` if omitted; quote sections are left
  // out of the nav entirely unless given one explicitly, so a plain pull
  // quote doesn't clutter the list.
  navLabel?: string;
  // Optional before/after chips rendered under the body copy, for making
  // a value proposition ("old mental model" → "new one") concrete.
  stateBefore?: string;
  stateAfter?: string;
};

export type ProjectMedia = {
  // "phone" = an actual UI screen recording, phone-framed, on the gray
  // stage. "context" = something that isn't a UI prototype at all (an
  // animatic, process footage), shown plainly and full-width with no
  // heading or caption of its own, so it reads as a different kind of
  // artifact rather than another screenshot. "image" = a static image
  // grid (non-video studies).
  kind: "phone" | "context" | "image";
  src: string;
  poster?: string;
  caption?: string;
  after: string;
};

export type Project = {
  slug: string;
  comingSoon?: boolean;
  title: string;
  company: string;
  blurb: string;
  timeframe: string;
  team?: string;
  role: string;
  tools?: string;
  tags: string[];
  nda?: boolean;
  cover: string;
  coverReel?: string;
  // A self-contained HTML page iframed over `cover` on the home page's
  // scroll-through, for projects whose cover is animated rather than a
  // still. `cover` stays the poster/fallback underneath it.
  coverHtml?: string;
  heroImage?: string;
  media?: ProjectMedia[];
  // Two prototype video clips shown upright and spaced apart in front of
  // the (blurred) cover photo on the home page's scroll-through project
  // reveal. Only set for projects where that reads well — not every cover
  // photo is a good blur backdrop, and not every project has spare clips.
  homePrototypes?: [
    { src: string; poster: string },
    { src: string; poster: string },
  ];
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "claude-lenses",
    title: "Bringing Expert Perspectives to Everyday Work",
    company: "Anthropic, Claude Lenses",
    blurb: "Claude recommends spending $2M. Before you sign off, use Lenses to see why a growth lead would say yes and a finance lead would walk away.",
    timeframe: "Fall 2026",
    role: "AI Product Manager",
    team: "Piper Yu",
    tools: "Codex, TypeScript, React, Playwright",
    tags: ["0-to-1 Product Strategy", "Interaction Design", "AI & Hardware", "Product Experimentation"],
    cover: "/media/claude-lenses/poster.webp",
    coverReel: "/media/claude-lenses/highlight.mp4",
    sections: [],
  },
  {
    slug: "stitch-ai",
    title: "Turn your camera roll into a vlog",
    company: "Stitch AI",
    blurb:
      "A camera roll remembers where you went. It leaves out why the trip mattered. Tell Stitch what happened and it turns your photos and narration into a first cut. Change the story by editing a sentence.",
    timeframe: "Summer – Fall 2025",
    team: "Justin Kim, Amy La, Maya P.",
    role: "Prototyping, System Design, Visual Design, Gen AI",
    tools: "Figma, ProtoPie, LottieLab, Gen AI tools",
    tags: ["Prototyping", "GenAI", "System Design"],
    cover: "/media/home/stitch-ai.jpg",
    homePrototypes: [
      { src: "/media/stitch-ai/concept-dump.mp4", poster: "/media/stitch-ai/concept-dump.jpg" },
      { src: "/media/stitch-ai/ai-feature.mp4", poster: "/media/stitch-ai/ai-feature.jpg" },
    ],
    media: [
      {
        kind: "context",
        src: "/media/stitch-ai/animatic.mp4",
        poster: "/media/stitch-ai/animatic.jpg",
        after: "Could telling the story out loud unlock the first cut?",
      },
      {
        kind: "phone",
        src: "/media/stitch-ai/dump-media-a.mp4",
        poster: "/media/stitch-ai/dump-media-a.jpg",
        caption: "Dump in photos and video, in whatever order they actually happened.",
        after: "Start with the clips you already have",
      },
      {
        kind: "phone",
        src: "/media/stitch-ai/dump-media-b.mp4",
        poster: "/media/stitch-ai/dump-media-b.jpg",
        caption: "Or just type. Nothing has to be photographed to count.",
        after: "Start with the clips you already have",
      },
      {
        kind: "phone",
        src: "/media/stitch-ai/concept-dump.mp4",
        poster: "/media/stitch-ai/concept-dump.jpg",
        caption: "A voice note about a trip becomes the raw material for a script.",
        after: "Ask what happened off camera",
      },
      {
        kind: "phone",
        src: "/media/stitch-ai/brainstorm-a.mp4",
        poster: "/media/stitch-ai/brainstorm-a.jpg",
        caption: "The brainstorm room turns rambling into a structured note.",
        after: "Ask what happened off camera",
      },
      {
        kind: "phone",
        src: "/media/stitch-ai/brainstorm-b.mp4",
        poster: "/media/stitch-ai/brainstorm-b.jpg",
        caption: "Recording the narration that becomes the story's backbone.",
        after: "What if you missed the best moment?",
      },
      {
        kind: "phone",
        src: "/media/stitch-ai/edge-case.mp4",
        poster: "/media/stitch-ai/edge-case.jpg",
        caption: "Not enough footage for a scene, filled in with a photo, scene by scene.",
        after: "What if you missed the best moment?",
      },
      {
        kind: "phone",
        src: "/media/stitch-ai/edit-script.mp4",
        poster: "/media/stitch-ai/edit-script.jpg",
        caption: "Editing the story by editing a sentence, not hunting down a clip.",
        after: "Cut a sentence and the video follows",
      },
      {
        kind: "phone",
        src: "/media/stitch-ai/ai-feature.mp4",
        poster: "/media/stitch-ai/ai-feature.jpg",
        caption: "The script it wrote, next to the exact photos it wrote from.",
        after: "Cut a sentence and the video follows",
      },
      {
        kind: "phone",
        src: "/media/stitch-ai/hero-loop.mp4",
        poster: "/media/stitch-ai/hero-loop.jpg",
        caption: "The finished story: scenes you can still scrub through and rearrange.",
        after: "What I took away",
      },
    ],
    sections: [
      {
        heading: "The problem",
        navLabel: "Problem",
        body: [
          "In the sample vlog, the best shot is a balloon over Napa. Put it first and you have a pretty view. Save it for the moment after a reluctant 5 AM wake-up and you understand why the walk was worth it.",
          "That’s the decision we wanted to speed up. Tell the story once, see which shots Stitch puts where, then ask it to end on the balloon. You can try a different ending without rebuilding the timeline.",
        ],
      },
      {
        heading: "What similar apps already tried",
        navLabel: "Competitors",
        kind: "insights",
        body: [
          "Before designing anything, we looked at what similar apps and competitors were already doing, and where each attempt stopped short.",
        ],
        cards: [
          {
            title: "Apps like TikTok and Instagram tried to simplify the editing timeline",
            body: "We found most video-storytelling apps try to simplify by stripping down the UI for simplicity.",
          },
          {
            title: "Emerging AI video editors focused solely on automating editing",
            body: "Automation helped with cuts and clips, but left the process of storytelling to the user.",
          },
          {
            title: "The best videos weren't based on editing skills. They were based on the story",
            body: "What matters at the core of a video isn't the flashy edits or camera equipment. It was the story.",
          },
        ],
      },
      {
        heading: "Could telling the story out loud unlock the first cut?",
        navLabel: "Hypothesis",
      },
      {
        heading: "Make the script the editing surface",
        navLabel: "Solution",
        body: [
          "Edit your video by letting AI edit the script. Dump in everything you have, get a script back, and shape the story by rewriting it instead of wrestling with a timeline.",
        ],
        stateBefore: "An intimidating timeline, built for editors.",
        stateAfter: "A script anyone can read, rewrite, and understand.",
      },
      {
        heading: "Start with the clips you already have",
        navLabel: "Media dump",
        body: [
          "Writing a script from nothing is the hardest part, so we never ask for one. Photos, video, or plain typed notes: none of it has to be curated first. AI turns whatever you dump in into a first script, then you pick a direction from there.",
        ],
      },
      {
        heading: "Ask what happened off camera",
        navLabel: "Talking it out",
        body: [
          "People surfaced far more detail rambling out loud than typing a note, so the brainstorm room lets you just talk. AI asks the follow-up questions a blank text field never would, then turns the conversation into a structured script.",
        ],
      },
      {
        heading: "What if you missed the best moment?",
        navLabel: "A-roll",
        body: [
          "The question that kept coming up in testing: what if you don't have enough footage? Our answer was A-roll: record yourself reading or reacting to the script, and that single clip becomes the story's backbone.",
          "We'd assumed every line of narration needed its own matching footage. A-roll broke that assumption. The story could carry itself, and existing photos and video became optional support instead of a requirement.",
        ],
      },
      {
        heading: "Cut a sentence and the video follows",
        navLabel: "Script editing",
        body: [
          "This is a storytelling tool before it's an editing tool, so editing had to happen at the level of a sentence, not a frame. Rewrite a line and the video follows. No timeline, no clips to hunt down.",
          "AI stays scoped to exactly what you gave it: generating video from your own photos, batch-editing your own script, rather than inventing anything from nothing.",
        ],
      },
      {
        heading: "What I took away",
        navLabel: "Reflection",
        body: [
          "Two lessons stuck with me: keep async collaboration succinct so the team doesn't lose the thread between sessions, and when you're pitching a GenAI feature, establish credibility on feasibility early, before the room starts asking whether it's actually possible to ship.",
        ],
      },
    ],
  },
  {
    slug: "self-serve-email-imports",
    comingSoon: true,
    title: "Grow paid memberships with free posts",
    company: "Patreon",
    blurb:
      "I designed Patreon’s first in-product guide to sharing posts for free. The idea was to give fans a taste of a creator’s work before asking them to pay for more.",
    timeframe: "Summer 2026",
    team: "Jessica Im, Emily Slaughter",
    role: "Product Manager, AI/ML",
    tools: "Figma, Claude, Playground, VSCode, Git",
    tags: ["Product Management", "Growth"],
    cover: "/media/home/self-serve-email-imports.jpg",
    coverHtml: "/media/self-serve-email-imports/walkthrough.html",
    // Avi Richards, https://unsplash.com/photos/PfUH_AuFE_0
    heroImage: "/media/self-serve-email-imports/artist-studio.jpg",
    media: [
      {
        kind: "image",
        src: "/media/self-serve-email-imports/03a-import-modal.png",
        caption: "Import layered over the list the creator is already looking at.",
        after: "Its own tab, or a modal on top of the ARM?",
      },
      {
        kind: "image",
        src: "/media/self-serve-email-imports/03b-import-tab.png",
        caption: "Import as a destination, with room for history and repeat runs.",
        after: "Its own tab, or a modal on top of the ARM?",
      },
      {
        kind: "image",
        src: "/media/self-serve-email-imports/04a-upload-with-preview.png",
        caption: "Proof the file was read correctly, and the only chance to catch a wrong export.",
        after: "Do we show them their emails before importing?",
      },
      {
        kind: "image",
        src: "/media/self-serve-email-imports/04b-upload-no-preview.png",
        caption: "Lighter. The count does the reassuring instead of the rows.",
        after: "Do we show them their emails before importing?",
      },
      {
        kind: "image",
        src: "/media/self-serve-email-imports/05a-modal-step-1.png",
        caption: "Step 1: is this the right file?",
        after: "Why the modal is two steps",
      },
      {
        kind: "image",
        src: "/media/self-serve-email-imports/05b-modal-step-2.png",
        caption: "Step 2: am I ready for these people to be members?",
        after: "Why the modal is two steps",
      },
      {
        kind: "image",
        src: "/media/self-serve-email-imports/05c-modal-step-confirm.png",
        caption: "Confirm, and the import commits.",
        after: "Why the modal is two steps",
      },
      {
        kind: "image",
        src: "/media/self-serve-email-imports/06-import-in-progress.png",
        caption: "The in-progress state after the creator commits.",
        after: "Import can take up to an hour",
      },
      {
        kind: "image",
        src: "/media/self-serve-email-imports/07a-summary-results.png",
        caption: "Imported and skipped, sized the same.",
        after: "We can't tell creators why emails were skipped",
      },
      {
        kind: "image",
        src: "/media/self-serve-email-imports/results.jpg",
        after: "One import, two destinations",
      },
      {
        kind: "image",
        src: "/media/self-serve-email-imports/08-arm-import-filter.png",
        caption: "An import filter added to the ARM.",
        after: "And then the list disappears into the audience",
      },
      {
        kind: "context",
        src: "/media/self-serve-email-imports/walkthrough.mp4",
        poster: "/media/self-serve-email-imports/preview.jpg",
        after: "End to end",
      },
    ],
    sections: [
      {
        heading: "Email import has a huge opportunity to drive more free behavior",
        navLabel: "Opportunity",
        kind: "insights",
        body: [
          "Email import is a way for creators to bring in an email list they've already built. Today it exists as a manual, ops-run service, used for part of conquest migrations. It could be a lever to drive more free behaviors from new and existing creators.",
        ],
        cards: [
          {
            title: "New creators don't start from zero",
            body: "People who start with an imported list already start to think about what they can do for these free members from day zero.",
          },
          {
            title: "Existing creators bring their free behavior over",
            body: "Existing creators already exhibit free behaviors on other platforms. We want them to bring that behavior to Patreon.",
          },
        ],
      },
      {
        heading: "A manual process can only reach so many creators",
        navLabel: "Problem",
        body: [
          "There are only so many imports ops can run. That caps reach, and when you have to triage, you prioritize larger creators. The creators who most need to not start from zero are the least likely to get an import.",
        ],
      },
      {
        heading: "What does a self-serve email import experience look like?",
        navLabel: "Hypothesis",
      },
      {
        heading: "Two parts: importing, and conveying the results",
        navLabel: "Solution",
        kind: "insights",
        body: ["I broke the self-serve experience into two parts."],
        cards: [
          {
            title: "01 — Importing",
            body: "Where the flow lives, how a creator uploads, and what they confirm before committing.",
          },
          {
            title: "02 — Conveying results",
            body: "How the summary gets back to the creator: what came in, what didn't, and where it all went.",
          },
        ],
      },
      {
        heading: "Its own tab, or a modal on top of the ARM?",
        navLabel: "Its own tab",
        body: [
          "A modal keeps import attached to its consequence: you import, it closes, and the list you were already looking at is different. A tab makes it a destination with room to grow.",
          "The likely use case is a creator doing multiple imports over time, and that scales with more complex features: import history, repeat runs, source connections. A tab holds that future; a modal doesn't.",
        ],
      },
      {
        heading: "Do we show them their emails before importing?",
        navLabel: "Preview or not",
        body: [
          "A preview reassures, but for a 40,000-row list it shows a fraction of a percent while implying you've verified the whole thing.",
          "A preview should verify parsing, not content: show enough to prove the file was read correctly, label it as a sample, and never let it pose as a review step.",
        ],
      },
      {
        heading: "Why the modal is two steps",
        navLabel: "Two-step commit",
        body: [
          "Import is effectively irreversible: once thousands of people are in a creator's audience, undoing it isn't a button.",
          "Two steps, because the creator is making two different decisions: is this the right file, and am I ready for these people to be members. Collapsing them into one means neither gets attention. Two is also the ceiling; a third would make a routine action feel like a contract.",
        ],
      },
      {
        heading: "Import can take up to an hour",
        navLabel: "The long wait",
        body: [
          "Imports run on the backend and can take up to an hour. That breaks the contract of a modal: modals are supposed to resolve. A spinner that spins for an hour reads as broken.",
          "Set the expectation before the wait, not during it. Say up front that this takes time, that it runs whether or not the creator stays, and that they'll be told when it's done, then release them. An honest estimate beats a fast-looking animation.",
        ],
      },
      {
        heading: "We can't tell creators why emails were skipped",
        navLabel: "Skipped emails",
        body: [
          "The system knows a record didn't make it, but it can't reliably explain which of several reasons applied to any given email.",
          "A creator uploads 5,000 emails, 4,700 import, and the natural next question, what happened to the other 300, has no answer we can give. The instinct is to bury it: shrink the number, gray it out, hide it behind a link. But a number the creator can compute themselves doesn't go away when you hide it. It just starts to look like a defect.",
          "Give skipped emails similar visual hierarchy to imported ones. Equal weight implies transparency: it tells the creator this is a normal outcome, not an error. A skipped count that looks like a warning generates a support ticket. One that sits calmly beside the imported count reads as accounting.",
        ],
      },
      {
        heading: "One import, two destinations",
        navLabel: "Two destinations",
        body: [
          "An import produces two kinds of members: email-only and free. Free members live in the ARM, but the ARM's structure made it difficult for email-only members to live there too. So one upload's results land in two different tabs.",
          "This is a system constraint the creator did not sign up for and does not care about. From their side it was one file and one action. Split the outcome across two tabs without explanation and you get a creator convinced half their list vanished.",
          "The design makes the split visible before it becomes confusing: a visible entry point surfaces the second destination as a real, named place rather than left to be discovered, and arrows on the review summary point each result to the page those members actually went to, so the summary works as a map, not a report. The summary stops being a receipt and becomes navigation.",
        ],
      },
      {
        heading: "And then the list disappears into the audience",
        navLabel: "Import filter",
        body: [
          "The summary answers “where did they go?” once, in the moment. The second the creator navigates away, an imported list dissolves into an audience of thousands, and every follow-up action becomes impossible.",
          "An import filter in the ARM. It's the unglamorous part and the one I'd defend hardest: it's what turns an import from an event into a cohort, something the creator can come back to, post to, and measure.",
        ],
      },
      {
        heading: "End to end",
        navLabel: "Walkthrough",
        body: ["Upload, confirm, wait, read the result, act on it."],
      },
      {
        heading: "Not shipped, here's what I'd watch",
        navLabel: "Reflection",
        body: [
          "This hasn't shipped, so rather than claim outcomes I don't have, here's what I'd instrument: reach and its shape (not just imports per month, but the size distribution of creators running them, since un-skewing access from large creators was the point), support volume on skipped emails (the real test of the equal-hierarchy call, since questions shouldn't scale with import volume if it works), second imports (repeat usage is what would justify the tab investment), and free behavior downstream, the actual hypothesis: do creators who import post to and build for free members more than creators who don't?",
          "Still open: whether the two-tab split can be fixed in the data model rather than papered over in the UI, and whether skip reasons can ever be surfaced. That constraint drove more compromise than anything else here.",
        ],
      },
    ],
  },
  {
    slug: "idle-songwriting",
    title: "Catch a hook before you forget it",
    company: "[untitled]",
    blurb:
      "A hook hits you on the train. You have the rhythm, a few syllables and two stops to catch it. We prototyped a way to loop the beat, star a take and work out the words later, all in the same place.",
    timeframe: "Fall 2025",
    team: "Justin Kim, Amy La, Maya P.",
    role: "Prototyping, Interaction Design, Motion Design",
    tools: "Figma, ProtoPie, LottieLab",
    tags: ["Interaction Design", "Motion", "Prototyping"],
    cover: "/media/idle-songwriting/highlight.jpg",
    coverReel: "/media/idle-songwriting/highlight.mp4",
    homePrototypes: [
      { src: "/media/idle-songwriting/clip-1-punchin.mp4", poster: "/media/idle-songwriting/clip-1-punchin.jpg" },
      { src: "/media/idle-songwriting/clip-2-rhyme.mp4", poster: "/media/idle-songwriting/clip-2-rhyme.jpg" },
    ],
    media: [
      {
        kind: "phone",
        src: "/media/idle-songwriting/clip-1-punchin.mp4",
        poster: "/media/idle-songwriting/clip-1-punchin.jpg",
        caption: "Hold to loop a section, then record over it.",
        after: "Keep the beat under the first take",
      },
      {
        kind: "phone",
        src: "/media/idle-songwriting/clip-2-generate.mp4",
        poster: "/media/idle-songwriting/clip-2-generate.jpg",
        caption: "The loop becomes temporary generated lyrics.",
        after: "Let a mumble become a rough draft",
      },
      {
        kind: "phone",
        src: "/media/idle-songwriting/clip-2-rhyme.mp4",
        poster: "/media/idle-songwriting/clip-2-rhyme.jpg",
        caption: "The Playground lets you explore rhyme schematics and adjust the take.",
        after: "Change a rhyme without losing the take",
      },
    ],
    sections: [
      {
        heading: "The train ride is part of the writing session",
        navLabel: "The spark",
        body: [
          "Imagine a line comes to you two stops from home. You can hum it right now. Ask you to name a project, find the right file and type out a verse, and the rhythm might be gone.",
          "I wanted to protect two moments. Getting an idea down takes seconds. Getting back into it days later means remembering how it sounded against the beat.",
        ],
      },
      {
        heading: "What 15+ artists told us",
        navLabel: "Research",
        kind: "insights",
        body: [
          "We interviewed and tested with over 15 working artists, musicians, and songwriters before designing anything. “It's more about finding a rhythm than the lyrics themselves,” one songwriter told us, a line that stuck with us through the rest of the project.",
        ],
        cards: [
          {
            title: "Quick bursts of inspiration end up in disorganized apps",
            body: "Ideas surfaced between activities and got scattered across notes apps and voice memos never built for songwriting.",
          },
          {
            title: "Artists don't want “one-prompt” AI",
            body: "Generating a full song end-to-end felt like the AI was writing it instead of them.",
          },
          {
            title: "Artists don't “write” lyrics, they punch in",
            body: "Lyrics came from laying down short takes over a beat and revising them, not composing line by line on a blank page.",
          },
        ],
      },
      {
        recording: true,
        heading: "Save the sound first",
        navLabel: "Try a take",
        body: [
          "I made the rough take the starting point. Follow one recording from a loop into a lyric draft, then try a different rhyme pattern. Each chapter plays the original prototype.",
        ],
      },
      {
        heading: "Keep the beat under the first take",
        navLabel: "Record over loop",
        body: [
          "A rapper might mumble the rhythm on the first pass, land a phrase on the second and miss the pocket on the third. I wanted them to keep going without stopping to rewind, so the same section of the beat comes back around automatically.",
          "The reel explores a way to keep the second take. Star it while the beat keeps playing. Later, the artist can hear exactly where the line came in without scrubbing through a train ride’s worth of recordings.",
        ],
      },
      {
        heading: "Let a mumble become a rough draft",
        navLabel: "Generate lyrics",
        body: [
          "A full verse from a prompt would force the artist to fit their delivery around someone else’s words. I put generation after recording so the artist sets the cadence first. The draft gives them something to sing against on the next pass.",
        ],
      },
      {
        heading: "Change a rhyme without losing the take",
        navLabel: "Adjust & refine",
        body: [
          "In Playground, switching the rhyme pattern highlights which words would change. The artist can try different endings over the same loop and keep the first recording. The goal for a studio session is a starting point. Bring the delivery you liked, the beat it sits on and a lyric draft with room to change.",
        ],
      },
      {
        heading: "What I took away",
        navLabel: "Reflection",
        body: [
          "We presented the five-day prototype to designers from Apple, Notion, Meta, Google Creative Lab and Figma. The question I’d test next is what happens a week after someone records a take.",
          "I’d ask artists to find an idea they saved on the move and build a second take. I’d compare time to resume against their usual voice memo and notes setup, and check whether they could recover the original after trying a new line.",
        ],
      },
    ],
  },
  {
    slug: "notability",
    title: "How can a teacher spot mistakes while everyone writes at once?",
    company: "Notability / Ginger Labs",
    blurb:
      "Notability Classrooms is a proposal for schools. Students work on one live page. AI flags a possible mistake privately, and the teacher decides whether to turn it into a question for everyone.",
    timeframe: "Fall 2025",
    team: "Ashley Kwak, Angela Luo, Mindy Tsai, Maple Leung",
    role: "Product Management, Interaction Design, Prototyping",
    tags: ["Product Management", "Interaction Design", "AI"],
    nda: true,
    cover: "/media/notability/mark.jpg",
    coverReel: "/media/notability/mark.mp4",
    media: [
      {
        kind: "image",
        src: "/media/notability/mockup.jpg",
        caption:
          "The original assignment workspace. The classroom demo is a separate reconstruction using a fictional lesson.",
        after: "What would a school pay for?",
      },
    ],
    sections: [
      {
        navLabel: "The buyer",
        heading: "What would a school pay for?",
        body: [
          "A student can choose Notability to keep a semester of notes together. A school buying it for every teacher and student needs a reason to use it together, during the lesson.",
          "My bet was that the notebook could help a teacher notice when to pause. A shared whiteboard makes everyone’s work visible. The teacher still has to scan every corner while explaining the next step.",
        ],
      },
      {
        navLabel: "Shared notes",
        heading: "Start with one problem on one live page",
        body: [
          "In this example, Ms. Lee opens an algebra exercise. Maya expands the expression, Noah draws it as an area model and Iris checks each term. They can see one another’s work as they write.",
          "I’d limit the first release to a teacher starting a shared page, students joining and writing, and the teacher addressing everyone. Personal notebooks stay outside the session. A school could try this in one lesson without moving its assignments or grading system.",
        ],
      },
      {
        navLabel: "The mistake",
        heading: "Maya writes 3(x + 2) = 3x + 2. Who gets interrupted?",
        body: [
          "The last 2 should be 6. Correct it automatically and Maya can copy the answer without understanding why. Flag the error publicly and the tool singles her out in front of her peers.",
          "I owned the interaction between detection and feedback. I chose a private suggestion for Ms. Lee. It points to the line, explains what might be wrong and offers a question she can ask while everyone is still working.",
        ],
      },
      {
        navLabel: "Teacher controls",
        heading: "Give the teacher the final edit",
        body: [
          "A half-written equation can look like a mistake. I’d wait for a pause in writing, group repeated alerts about the same step and let the teacher dismiss a suggestion without changing the board.",
          "The trade-off is attention. Every alert competes with teaching. A teacher should be able to check the reasoning and see exactly what will go public in one glance.",
        ],
      },
      {
        navLabel: "Try the lesson",
        classroom: true,
        heading: "Can one private hint help the whole class?",
        body: [
          "Take Ms. Lee’s seat. Change the question, send it to everyone or let the class keep working. Only the question gets posted. Students make the corrections themselves.",
        ],
      },
      {
        navLabel: "Pilot plan",
        heading: "Would a teacher open it again next week?",
        body: [
          "I’d pilot the same type of exercise with and without private suggestions. I’d track how often teachers catch a misconception before moving on, then give students a fresh problem to solve independently. Fixing one shared page tells us little about what stuck.",
          "For the school, I’d look at how many teachers start another session without prompting. I’d also review false alerts, dismissals and interruptions. If the board gets used but the hints are mostly noise, I’d narrow detection before asking a school to expand.",
        ],
      },
    ],
  },
  {
    slug: "digital-pool",
    title: "A design system for 45,000+ pool tournaments",
    company: "Digital Pool",
    blurb:
      "Players need to tell a $28 entry fee from $67 in added prize money at a glance. My job was to decide where designers needed flexibility and which details every tournament listing had to protect across iOS and web.",
    timeframe: "Summer 2024",
    team: "Piper Yu, Alexis Gu, Emily Tsai, Christopher Clark, 2 frontend developers",
    role: "Visual Design, Design Systems",
    tags: ["Design Systems", "Visual Design"],
    cover: "/media/digital-pool/components.jpg",
    coverReel: "/media/digital-pool/components.mp4",
    sections: [
      {
        navLabel: "The brief",
        poolExample: "screens",
        heading: "You have $30 and want to play 9-ball tonight.",
        body: [
          "You can filter for 9-ball. You still need to check the fee, the start time and how far you’ll have to drive. If each listing puts those details somewhere different, every tournament becomes a fresh search.",
          "With two frontend developers covering iOS and web, I started with the parts players use together most often in that search. The filters narrow the field. The cards make the remaining events easy to compare.",
        ],
      },
      {
        navLabel: "Tournament card",
        poolExample: "list",
        heading: "Keep the money in the same place",
        body: [
          "The $25 event is mixed. The $28 event is 9-ball. I put the game first, then labeled both dollar amounts in the same row so players can scan straight down the list. The venue and date line up underneath.",
          "Organizers still get room for a recognizable poster. Giving the image a fixed share of the card protects the space players need for the details.",
        ],
      },
      {
        navLabel: "Variant decisions",
        poolExample: "variants",
        heading: "Would I add a card for events with no prize?",
        body: [
          "I’d decline that request. A second card would let a designer close up the space, but it would also ask them to decide what an empty field means. Only the organizer knows whether there’s no added money or the amount is still pending.",
          "Instead, I’d make the amount optional and keep the layout rules shared. Hide the divider when the amount is unknown. Show $0 when the organizer enters zero. A long title can wrap, but the entry fee always gets a label.",
        ],
      },
      {
        navLabel: "Accessibility",
        poolExample: "resize",
        heading: "What should give way when the text gets bigger?",
        body: [
          "The strongest argument for a compact card is comparison. Seeing two events together saves a player from having to remember the price of the first one. But a fixed height forces a choice when someone enlarges the text. Shrink the type, cut off details or let the card grow.",
          "I’d give up the extra listing on screen. In this example the poster moves out of the way first, then the facts stack. Designers can choose the image, but they can’t shrink the entry fee or hide the start time to make the card fit.",
        ],
      },
      {
        navLabel: "Shared styles",
        poolExample: "roles",
        heading: "A muted label can still carry the deciding detail",
        body: [
          "I organized the palette around light and dark surfaces and explored separate type scales for headlines and body text. The harder question was how much freedom to leave at the point of use.",
          "A designer might want the venue to fade into the background so the event title stands out. For a player deciding whether they can get there by 11, that address matters as much as the price. I’d give designers a tested text and background pairing and use weight and spacing to separate the two.",
        ],
      },
      {
        navLabel: "Interaction states",
        poolExample: "formats",
        heading: "A third checkbox state is worth the extra work",
        body: [
          "Clear 9-ball and leave every other game selected. A check beside “All Tournaments” would promise too much. An empty box would suggest the filter is off. Here the dash communicates a real choice a player made, so it earns a place in the system.",
          "I’d let designers pick the games and their order. The group determines the parent state from the selection. That keeps a designer from setting a checkmark that contradicts the list, and lets the same control expose a mixed state to assistive technology.",
        ],
      },
      {
        navLabel: "Handoff",
        heading: "One complete search on both platforms",
        body: [
          "I’d approve a new variant when the player needs to understand something different or take a different action. Before extending the library, I’d ask both developers to run the same search with the same events on iOS and web.",
        ],
        kind: "insights",
        cards: [
          { title: "Check parity", body: "Try long titles and missing payouts with enlarged text. Navigate with a keyboard and listen for the fee, date and mixed selection state with a screen reader." },
          { title: "Test the $30 decision", body: "Ask players to find an eligible 9-ball event in the old and new lists. Compare time to a correct choice and count fee mix-ups." },
          { title: "Check reuse", body: "Try the controls on a second screen. Track which ones work unchanged and investigate each exception before adding a variant." },
        ],
      },
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
