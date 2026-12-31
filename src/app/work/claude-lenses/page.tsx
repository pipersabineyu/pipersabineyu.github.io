import type { Metadata } from "next";

import { CaseStudyNav } from "@/components/CaseStudyNav";
import { CaseVideo } from "@/components/CaseVideo";
import { getProject } from "@/lib/projects";
import { Review, Alternatives, Flows, Chapters } from "./Lab";
import { Hardware } from "./Hardware";
import "./lenses.css";

const project=getProject("claude-lenses")!;
export const metadata:Metadata={title:project.title+" — Claude Lenses",description:project.blurb};


const chapters=[
 ["overview","Overview"],["review","Try Lenses"],["flows","Core flows"],["why","The opportunity"],["people","Who it’s for"],["landscape","Why Claude"],["hardware","Hardware pivot"],["models","Three prototypes"],["tests","Validation"],["decisions","Product decisions"],["launch","Launch strategy"],["reflection","Reflection"]
].map(([id,label])=>({id,label}));

function Path({steps}:{steps:string[]}){
 return <ol className="path">{steps.map((s,n)=><li key={n}>{s}</li>)}</ol>
}


export default function Page(){
 return <article className="study lenses">
 <header id="overview" className="study-lead"><div><small>{project.company}</small><h1>{project.title}</h1><p className="study-pitch">{project.blurb}</p><small>Independent speculative concept · 2027</small></div>
 <div className="study-hero" data-project={project.slug}>
  <CaseVideo className="cover-reel story" src={project.coverReel} poster={project.cover} muted playsInline controls loop aria-label="Claude Lenses, expert review methods applied to a launch draft"/>
  <CaseVideo className="cover-reel story mobile-story" src="/media/claude-lenses/highlight-mobile.mp4" poster="/media/claude-lenses/poster-mobile.webp" muted playsInline controls loop aria-label="Claude Lenses, expert review methods applied to a launch draft"/>
 </div></header>
 <CaseStudyNav items={chapters}/>
 <div className="study-content">
 <Chapters items={chapters}/><div className="lens-meta">
  <div><small>Timeline</small>{project.timeframe}</div>
  <div><small>Role</small>{project.role}</div>
  <div><small>Team</small>{project.team}</div>
  <div><small>Tools</small>{project.tools}</div>
 </div>

<section id="review">
 <small>01 / Interactive prototype · Fictional authors, methods and pilot data</small>
 <h2>Introducing Claude Lenses</h2>
 <p>Apply an expert perspective to any piece of work. See what it challenges, understand why, and decide what to change.</p>
 <p>Claude wants to spend $2M. Sales doubled, so it sounds like an easy yes. Inspect the pilot report and look at what else doubled.</p>
 <Review/>
 <details><summary>How would the review work under the hood?</summary>
 <p>This demo uses scripted reviews. In production I’d send the chosen rubric and authorized sources to Claude. Each finding would need an exact quote, document version, paragraph ID, criterion, source reference and proposed edit. Missing evidence should produce a question.</p>
 <p>Check that the quote and source still exist before showing the note. Reattach unchanged passages by ID and text. If an edit changes the claim, archive affected reviews and ask before running them again. Only apply the selected diff against a matching version.</p></details>
 </section>

 <section id="flows"><small>02 / Core flows</small>
 <h2>One piece of work. Many ways to see it.</h2>
 <p>Start with a claim. Bring in a second method when the trade-off matters. Keep the final edit yours.</p>
 <Flows/></section>

 <section id="why"><small>03 / My hypothesis for 2027</small>
 <h2>AI solved creation. Judgment is the next bottleneck.</h2>
 <p>Writing a credible launch plan used to take time and experience. Now I can get a polished draft in seconds. If I’ve never run a shipping experiment, how would I know to ask about the ad budget?</p>
 <figure className="network">
 <Path steps={["Request","✳ Claude","Launch plan"]}/>
 <div className="fork">Today · What did I miss?</div>
 <div className="route"><span>With Lenses</span>
 <div className="branches">{[["@Growth","Repeat orders unknown"],["@Finance","Profit fell 10%"],["@Evidence","Ad spend doubled"]].map(([s,v])=><div key={s}><b>{s}</b>{v}</div>)}</div>
 <h3>I’ll test the offer before committing $2M.</h3></div>
 </figure>
 <p>One researcher can teach a method once. Each reader sees why it matters on a sentence they wrote. My bet is that some will ask that question themselves next time.</p>
 <blockquote>AI democratized creation. Claude Lenses could democratize access to expertise.</blockquote>
 </section>

 <section id="people"><small>04 / Audience hypothesis</small>
 <h2>Start with people who make consequential decisions with AI.</h2>
 <p>I’d start with product managers. A launch proposal comes back every quarter, crosses functions and pits growth against cost. You can follow an assumption from the first draft to a decision and eventually a business result.</p>
 <figure className="journey"><Path steps={["Draft proposal","Ask stakeholders","Reconcile critiques","Revise plan","Present decision"]}/>
 <strong>↑ Run @Evidence before the first handoff</strong>
 <h3>Catch the missing control while the plan is cheap to change.</h3>
 A reviewer’s time is scarce. A finance objection buried in chat may arrive a day before launch and contradict last week’s growth review. Stakeholders still decide what risk to take.</figure>
 <details><summary>How I’d check the audience choice</summary>
 <p>Recruit PMs who can walk through two recent decisions with redacted drafts, comments and timestamps. Trace the first costly change back to a missed check. Compare that pattern with researchers, engineers, analysts and designers before expanding. If delays come from unresolved authority, a rubric won’t help.</p></details>
 </section>

 <section id="landscape"><small>05 / Product research</small>
 <h2>Why Claude, and why isn’t this already a Skill?</h2>
 <p><a href="https://support.claude.com/en/articles/12512176-what-are-skills">Claude Skills</a> can already carry a reusable methodology. I’d keep that capability and test one change. What happens when each finding stays attached to the work?</p>
 <div className="contrast"><figure><small>Skill · Example chat workflow</small><q>Check the pilot for confounders.</q><div>✳ Ad spend also doubled. Consider revising the proposal.</div><b>Find the passage → Edit the draft</b></figure>
 <figure><small>Lens · Proposed review</small><h3><mark>Sales doubled.</mark></h3><div>@Evidence · v1.4<br/>Ad spend doubled too.</div><b>§2 → Inspect report → Review edit</b></figure></div>
 <p>Claude can reason over a proposal alongside <a href="https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them">Artifacts</a>, reuse context in <a href="https://support.claude.com/en/articles/9517075-what-are-projects">Projects</a> and offer <a href="https://claude.com/changelog/claude-for-word-redlining">tracked edits in Word</a>. That gives a review layer a natural home. If a Skill with existing edits performs just as well, I’d ship the Skill.</p>
 <details><summary>What I’d borrow from other review habits</summary>
 <p>A prompt is flexible if you know the right questions. A colleague can spot a political constraint absent from the draft and own the call. A Lens could help you use their time on those harder conversations.</p>
 <p><a href="https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/">Gemini’s reusable styles</a> let someone choose a look without describing it. I’d make a review method just as easy to find, with attribution and limits visible. <a href="https://docs.github.com/en/copilot/concepts/agents/code-review">Copilot code review</a> shows the value of comments close to a change. A launch plan also needs room for legitimate disagreement.</p></details></section>

 <section id="hardware"><small>06 / Challenging my original brief</small>
 <h2>Does expert judgment need its own device?</h2>
 <p>I started by designing hardware for Claude. Each concept made a gesture easier. I put each one up against the same review on a laptop or tablet.</p>
 <Hardware/>
 <details><summary>My trade-offs · Concept estimates, untested</summary>
 <table><thead><tr><th>Input</th><th>Adoption &amp; portability</th><th>Build &amp; cost</th></tr></thead>
 <tbody>{[["Dial","Stationary. Buy and pair an accessory.","Low parts cost. Map app focus and dial states."],["Pen","Pocketable. Carry, charge and calibrate.","Medium cost. Sense position and match paper to files."],["Margin","Portable, but a second screen to maintain.","Highest cost. Display, stylus, sync and repairs."],["Existing device","Already with the draft. No extra purchase.","No new manufacturing. Still need robust anchors."]].map(([a,b,c])=><tr key={a}><th>{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody></table>
 <p>A laptop covers switching. An <a href="https://www.apple.com/ipad/">iPad</a> with <a href="https://www.apple.com/apple-pencil/">Pencil</a> covers handwriting. <a href="https://remarkable.com/">reMarkable</a> already addresses focused paper-like review. I couldn’t justify asking people to migrate their documents to get a better question.</p></details>
 <p>Hardware could make the interaction more tactile, but it does not fundamentally unlock access to expertise. The more compelling opportunity is bringing Lenses to the devices people already use.</p></section>

 <section id="models"><small>07 / Working prototypes · Same draft and sample data</small>
 <h2>Three ways to bring expert judgment into Claude.</h2>
 <Alternatives/>
 <p>I’d test C first. If someone can point to the sentence they changed and explain why, we can tell whether the interaction helped them think.</p></section>
<section id="tests"><small>08 / Proposed studies · No participant results</small>
 <h2>Would Lenses improve decisions, or just make feedback look better?</h2>
 <p>Recruit PMs who regularly review proposals. Seed realistic scenarios with a missing control, a valid counterargument and a plausible distraction. Randomize order across matched tasks and keep the model, sources and difficulty fixed.</p>
 <figure className="studyplan"><Path steps={["Review solo","Choose an action","Explain why","Blind scoring"]}/>
 <small>Sample scoring rubric · Two independent reviewers</small>
 <div><b>0</b>“Sales doubled. Launch.”</div><div><b>1</b>“Ad spend changed too.”</div><div><b>2</b>“Hold ad spend equal and test profit per visitor.”</div>
 </figure>
 <p>Score evidence, trade-offs and the proposed action from 0 to 2 each. Resolve scoring disagreements before unblinding. Pilot for variance, then set sample size and preregister the following proposed gates.</p>
 {[
 ["Does the layer beat a Skill?","Prompt → Skill → Inline","Give each condition the identical rubric. Track valid findings, false critiques, time to a defensible recommendation and unaided explanations. Offer all three on the next task.","Require a one-point gain out of six over a strong Skill with no rise in false critiques or more than 10% extra time. If the difference is negligible, use Skills. If uncertain, gather more evidence."],
 ["Which interaction helps?","Library / Panel / Inline × one or two Lenses","Rotate equivalent proposals. Score issues found, resolution of conflicts, appropriate revisions and next-day recall. Ask for effort on a seven-point scale.","Choose inline only with at least 10 percentage points more appropriate revisions than the next best option and no worse recall or effort. Default to one Lens unless a second clears the same bar."],
 ["Is authorship worth funding?","Generic method versus consenting expert","Mask authorship and match presentation. On unfamiliar tasks, have domain reviewers rate specificity, accuracy, usefulness and reasoning depth. Count new, valid blind spots.","Commission more methods only if the expert version finds an additional valid gap per task on average with equal or better accuracy and usefulness. Otherwise drop the marketplace."],
 ["Does the habit last?","Week 1 onboarding → Weeks 2–6 optional","Log voluntary reviews per eligible document, repeat methods and reverted edits with consent. Ask in a weekly diary which changes survived stakeholder review.","Continue if half of eligible PMs return in both final weeks and most accepted changes remain useful. A launch spike followed by abandonment means revisit the workflow."]
 ].map(([title,flow,task,gate],i)=><details key={title}><summary>0{i+1}　{title}</summary><h4>{flow}</h4><p>{task}</p><p>{gate}</p></details>)}
 </section>

 <section id="decisions"><small>09 / What I’d take into testing</small>
 <h2>Designing for judgment, not more AI output.</h2>
 <div className="choices">
 {[
 ["Keep feedback in context","Chat · Check the numbers","§2 Sales doubled. ↳ Ad spend did too."],
 ["Preserve disagreement","Consensus · Proceed carefully","Growth → Launch　 Finance → Wait"],
 ["Give the writer control","Draft rewritten","$2M → $75 test　✓ Accept　× Reject"],
 ["Show the method","Act like an expert","Maya Chen · Causal inference v1.4"],
 ["Start with one question","6 simultaneous critiques","@Evidence　＋ Compare"]
 ].map(([a,b,c])=><figure key={a}><figcaption>{a}</figcaption><span>{b}</span><div>{c}</div></figure>)}</div>
 </section>

 <section id="launch"><small>10 / Distribution and business model</small>
 <h2>From individual expertise to institutional knowledge.</h2>
 <p>First, a PM saves a method that caught something important. Next, a researcher gets paid to publish and maintain it. The bigger opportunity is making a team’s own standards available before anyone asks for a review.</p>
 <figure className="network enterprise"><small>Private workspace · Example</small>
 <h3>@LaunchReadiness <sup>v1.2</sup></h3>
 <Path steps={["Lead sets rule","PM applies","Owner signs off"]}/>
 <q>Every rollout needs a stop rule.</q><div>§3 · Who can stop the pilot if profit falls?</div></figure>
 <p>I’d test whether teams pay for permissioned standards and fewer repeat review cycles. Anyone can copy a checklist. Defensibility depends on contributors staying involved and teams repeatedly getting better decisions than they could with a prompt.</p>
 <details><summary>Who controls a Lens and the data it sees?</summary>
 <p>Commission methods with written consent, licensing terms, maintenance fees and withdrawal rights. Evaluate against held-out examples before publication. Pin versions and show changes before upgrading.</p>
 <p>Organizations own private methods. Restrict publication to named owners and retrieval to the reader’s existing permissions. Never send drafts to outside authors. Log which version informed a decision and require a human owner to approve it.</p></details>
 <ol className="roadmap">{["MVP · Validate inline review with three methods in one Artifact.","Commission expert frameworks and compare them with generic rubrics.","Open discovery and contribution if authorship earns its place.","Pilot private Lenses with teams that repeat the same reviews.","Expand to research papers, designs and code with domain-specific evaluation."].map((s,i)=><li key={s}><small>0{i+1}</small>{s}</li>)}</ol>
 </section>
 <section id="reflection"><small>11 / Reflection</small>
 <h2>I’d leave the dial on the workbench.</h2>
 <p>I started this project wondering what Claude hardware I’d want on my desk. I loved turning the dial. Then I realized the moment I wanted to repeat was noticing the line about ad spend.</p>
 <blockquote>The next time I see “sales doubled,” will I ask what else changed before Claude does?</blockquote>
 </section></div></article>;
}
