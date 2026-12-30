import type { Metadata } from "next";

import { CaseStudyNav } from "@/components/CaseStudyNav";
import { CaseVideo } from "@/components/CaseVideo";
import { getProject } from "@/lib/projects";
import { Review } from "./Lab";
import "./lenses.css";

const project=getProject("claude-lenses")!;
export const metadata:Metadata={title:project.title+" — Claude Lenses",description:project.blurb};
const chapters=[["review","Try Lenses"],["why","The opportunity"],["landscape","What exists"],["decisions","Product decisions"],["tests","Validation"],["launch","0 → 1 → 100"]].map(([id,label])=>({id,label}));
function Choices({items}:{items:string[][]}){
 return <dl>{items.map(([title,body])=><div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>;
}
function Sketch({type}:{type:number}){
 return <svg viewBox="0 0 200 148" aria-hidden="true">
 {type===0?[0,1,2].map(n=><g key={n} transform={"translate(32 "+(20+n*38)+")"}><rect width="136" height="31" rx="5" fill="#fffcf6"/><circle cx="17" cy="15" r="8" fill={["#b74521","#31579a","#366552"][n]}/><path d="M34 13h60m-60 6h32m48-3h10m-5-5v10" stroke="#594f46" /></g>):
 <g transform="translate(-3 0)">
 <rect x="44" y="18" width="88" height="112" fill="#fffdf8"/>
 <path d="M54 35h44" stroke="#43352c" strokeWidth="5"/>
 <rect x="52" y="60" width="62" height="9" fill="#fabf96"/>
 {[0,1,2,3,4,5,6].map(n=><path key={n} d={"M55 "+(48+n*8)+"h"+(n%3===2?48:65)} stroke="#887c6b" strokeWidth="2"/>)}
 <path d="M112 64h32" stroke="#b74521"/><rect x="140" y="51" width="49" height="30" fill="#b74521"/><path d="M147 60h32m-32 6h22" stroke="white"/>
 </g>}
 </svg>;
}
export default function Page(){
 return <article className="study lenses">
 <header className="study-lead"><div><small>{project.company}</small><h1>{project.title}</h1><p className="study-pitch">{project.blurb}</p></div>
 <div className="study-hero" data-project={project.slug}>
  <CaseVideo className="cover-reel story" src={project.coverReel} poster={project.cover} muted playsInline controls loop aria-label="Claude Lenses, expert review methods applied to a launch draft"/>
  <CaseVideo className="cover-reel story mobile-story" src="/media/claude-lenses/highlight-mobile.mp4" poster="/media/claude-lenses/poster-mobile.webp" muted playsInline controls loop aria-label="Claude Lenses, expert review methods applied to a launch draft"/>
 </div></header>
 <CaseStudyNav items={chapters}/>
 <div className="study-content">
 <div className="lens-meta">
  <div><small>Timeline</small>{project.timeframe}</div>
  <div><small>Role</small>{project.role}</div>
  <div><small>Team</small>{project.team}</div>
  <div><small>Tools</small>{project.tools}</div>
 </div>
 <section id="review"><small>Interactive concept · Fictional authors and draft</small>
 <h2>AI can write a launch plan in seconds. How do you know it’s good?</h2>
 <p>“Customers will pay $99 a month” sounds convincing in a polished deck. A researcher would ask who actually paid. A finance lead would ask whether $99 covers the cost of serving them. You need both questions before you set a price.</p>
 <p>Choose a Lens to see which passage it questions. Pin Evidence and switch to Finance to compare two tests of the same claim.</p>
 <Review/>
 </section>
 <section id="why"><small>My bet for 2027</small><h2>The scarce skill is knowing what to question.</h2>
 <p>When I ask Claude to critique my work, I still have to know what a good critique looks like. If I’ve never run a pricing study, I might accept a survey as proof of demand.</p>
 <figure className="lens-reveal"><small>Evidence · Purchase intent</small><h3>Did customers <mark>say they’d pay</mark> or did they pay?</h3><div>Replace the forecast with a paid pilot for freelance designers. Check renewals before expanding.</div></figure>
 <p>A researcher can publish that distinction once. The next person who applies it sees the test, the passage that triggered it and a way to check the claim. They can take that question into their next review.</p>
 <details><summary>Who would use Lenses first?</summary><p>I’d start with product teams reviewing launch proposals every week. There’s a written decision, an accountable reviewer and a later outcome. That makes it possible to see which notes actually changed a plan.</p></details>
 </section>
 <section id="landscape"><small>Secondary research</small><h2>Make a way of thinking as easy to select as a visual style.</h2>
 <p>What caught my eye about <a href="https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/">Gemini’s custom styles</a> was the shortcut. You can choose a look without knowing how to describe it. Could someone choose a review method without knowing every question an expert would ask?</p>
 <div className="lens-pair"><figure><div className="lens-art">Aa</div><figcaption>Gemini · Apply a look</figcaption></figure><figure><div className="lens-art"><mark>Who paid?</mark></div><figcaption>Lenses · Apply a test</figcaption></figure></div>
 <details><summary>What Claude already supports</summary>
 <p><a href="https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory">Skills and connectors</a> can carry a method and bring in source material. <a href="https://support.claude.com/en/articles/9517075-what-are-projects">Projects</a> hold shared context. A <a href="https://claude.com/marketplace/plugins">plugin marketplace</a> already helps people discover workflows.</p>
 <p>Claude also has <a href="https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them">Artifacts</a> and <a href="https://claude.com/changelog/claude-for-word-redlining">tracked edits in Word</a>. I’d build on those patterns. The missing interaction I’d test is selecting a published method, seeing exactly where it applies and carrying that same test into the next draft.</p></details>
 </section>
 <section id="decisions"><small>Product decisions</small><h2>Where should the expertise live?</h2>
 <div className="lens-directions">{["Prompt library","Review layers"].map((label,i)=><figure key={label}><Sketch type={i}/><figcaption>{label}</figcaption></figure>)}</div>
 <p>A saved prompt is easy to share. The hard part comes after the review, when I’m scrolling between a critique and the paragraph it belongs to. I’d use a Skill to run the test and put the result beside the passage in Artifacts.</p>
 <h3>What makes a Lens worth saving?</h3>
 <p>Each author supplies a test, examples of work that passes and fails, and cases where the test should stay silent. Claude locates the passage and explains the match. The author gets credit for the method. The reader decides whether the note fits.</p>
 <Choices items={[
 ["Discover","Search by task. A researcher might publish a purchase intent test for proposals, a designer a contrast check for mockups, and an engineer a capacity check for code."],
 ["Inspect","Preview a worked example, author credentials, sources, scope and version before applying a method. A name alone can lend a weak test too much authority."],
 ["Compare","Show one method at a time by default. Pin notes when the trade-off matters. Finance may need a higher price while Evidence calls for testing the current one first."],
 ["Revisit","Tie each note to a passage and rubric version. When the passage changes, mark the note stale and let the reader rerun the check."]
 ]}/>
 </section>
 <section id="tests"><small>Proposed studies · No results yet</small><h2>Would a better prompt work just as well?</h2>
 <p>Give PMs two identical launch plans. In one, the $99 claim comes from a survey. In the other, it comes from renewals. Can reviewers tell which plan needs a test and explain why?</p>
 <ol>{[
 ["Does judgment improve?","Chat → Skill → Lenses","Hold the model and rubric constant. Have reviewers score decisions blind on the trade-offs considered, the assumptions tested and when the team would reverse course. If a Skill ties, ship the Skill."],
 ["How much feedback at once?","Chat → Notes → Switch → Compare","Compare chat, sequential notes, one Lens at a time and side-by-side review. Include conflicting advice. Can readers explain their decision a day later? Ask which view they’d choose again."],
 ].map(([title,arms,body])=><li key={title}><h3>{title}</h3><strong>{arms}</strong><p>{body}</p></li>)}</ol>
 </section>
 <section id="launch"><small>Launch and expansion</small>
 <h2>When does one good review become a product?</h2>
 <h3>0 → 1 · Earn a second use</h3>
 <p>I’d start with a researcher and one product team. Turn their purchase intent check into an Evidence Lens, then try it on the team’s next launch plan. The first signal is whether someone reaches for it again, unprompted, on a different draft.</p>
 <h3>1 → 100 · Share the method across teams</h3>
 <p>Can a second team use the same test without the researcher in the room? I’d follow the first shared Lens before opening a public library.</p>
 <Choices items={[
 ["Authors","Give experts a way to publish the test with a worked example, a counterexample and a version history. Credit the author on every note."],
 ["Teams","Let teams save a private set of Lenses for recurring reviews. A launch checklist might pair Evidence with Finance while keeping each critique separate."],
 ["Discovery","Organize the library around questions like “Will people pay?” Rank methods by how often teams reuse them on new work. Track dismissed notes to catch noisy methods."]
 ]}/>
 <figure className="lens-reveal"><small>The test I care about most</small><h3>A week later, does the reader ask <mark>“Who actually paid?”</mark> before Claude does?</h3></figure>
 </section></div></article>;
}

