import type { Metadata } from "next";
import { profile } from "@/lib/profile";

import { CaseStudyNav } from "@/components/CaseStudyNav";
import { CaseVideo } from "@/components/CaseVideo";
import { getProject } from "@/lib/projects";
import { Review, Alternatives, Chapters } from "./Lab";
import { Hardware } from "./Hardware";
import "./lenses.css";

const project=getProject("claude")!;
export const metadata:Metadata={title: `Claude | ${profile.name}`,description:project.blurb};


const chapters=[
 ["overview","Overview"],["review","Try Lenses"],["flows","How it works"],["why","The opportunity"],["people","Who it’s for"],["landscape","Why Claude"],["hardware","Hardware pivot"],["models","Manual prototypes"],["tests","Validation"],["decisions","Product decisions"],["launch","Launch strategy"],["reflection","Reflection"]
].map(([id,label])=>({id,label}));

function Path({steps}:{steps:string[]}){
 return <ol className="path">{steps.map((s,n)=><li key={n}>{s}</li>)}</ol>
}


export default function Page(){
 return <article className="study lenses">
 <header id="overview" className="study-lead"><div><small>{project.company}</small><h1>{project.title}</h1><p className="study-pitch">{project.blurb}</p><small>Independent speculative concept · 2027</small></div>
 <div className="study-hero" data-project={project.slug}>
  <CaseVideo className="cover-reel" src={project.coverReel} poster={project.cover} muted playsInline controls loop aria-label="Claude Lenses, expert review methods applied to a launch draft"/>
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
 <h2>How do you ask for expertise you don’t know you’re missing?</h2>
 <p>Imagine you’re about to sign off on a $2M launch. Claude wrote the proposal. Would you know which question to ask before you approve it?</p>
 <p>Try <b>Review with Lenses</b>. Claude matches the draft to expert methods and leads with the finding most likely to change the decision. Only you can change the draft.</p>
 <Review/>
 <details><summary>How would the review work under the hood?</summary>
 <p>This demo uses scripted reviews. In production I’d send the matched rubrics and authorized sources to Claude. Each finding would need an exact quote, document version, paragraph ID, criterion, source reference and proposed edit. Missing evidence should produce a question.</p>
 <p>Check that the quote and source still exist before showing the note. Reattach unchanged passages by ID and text. If an edit changes the claim, archive affected reviews and ask before running them again. Only apply the selected diff against a matching version.</p></details>
 </section>

 <section id="flows"><small>02 / Final direction · Contextual review</small>
 <h2>One click to review. A separate choice to revise.</h2>
 <p>The first prototype asked people to pick a Lens. A PM worried about cost might pick Finance and never see the evidence problem. I moved that choice behind the review.</p>
 <figure className="journey"><Path steps={["Read the draft","Match methods","Rank findings","Preview edit","Author decides"]}/>
 <h3>“Sales doubled” calls for a causal check.</h3>
 <p>The $2M commitment also calls for a margin check. The promise to reach everyone raises a question about repeat purchases.</p></figure>
 <p>I’d rank issues by how much they could change the decision and how directly the source supports them. A second change in the pilot undermines the case for spending $2M, so it comes first. Whether customers return matters later.</p>
 <details><summary>What if Claude picks the wrong Lens?</summary>
 <p>Show the matching criteria, author and version alongside each method. Let the writer remove a match, add a private team rule or inspect conflicting views. If the source is missing, ask for it. If nothing relevant matches, say so.</p></details></section>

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
 <strong>↑ Review the proposal before the first handoff</strong>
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

 <section id="models"><small>07 / Earlier explorations · Manual selection</small>
 <h2>What should the writer have to choose?</h2>
 <p>Manual selection gives specialists precise control. For everyone else, browsing a library, choosing a reviewer and comparing answers adds work before the first useful finding. Each choice is a chance to abandon the review.</p>
 <Alternatives/>
 <p>I kept the inline link between a claim and its critique. The final design recommends methods upfront and keeps the picker one level deeper. That reduces the effort to start, at the risk of making an incomplete review feel exhaustive. Showing why each method ran makes that choice easier to challenge.</p></section>
<section id="tests"><small>08 / Proposed studies · No participant results</small>
 <h2>Does skipping the picker help people catch more?</h2>
 <p>I’d randomly assign first-time PM users to a manual picker or one-click contextual review. Both groups would see the same draft, sources, method library and review UI. Only the starting interaction would differ. I’d balance prior domain experience across groups.</p>
 <p>Give each PM a proposal to approve or revise without mentioning the hidden flaw. Include a second task where the recommended set misses a relevant method. Can people recognize the gap and correct it?</p>
 <figure className="studyplan"><Path steps={["Open draft","Review","Decide","Explain unaided"]}/>
 <small>Sample scoring rubric · Two independent reviewers</small>
 <div><b>0</b>“Sales doubled. Launch.”</div><div><b>1</b>“Ad spend changed too.”</div><div><b>2</b>“Hold ad spend equal and test profit per visitor.”</div>
 </figure>
 <p>My primary measure would be the share of all assigned PMs who identify the hidden issue and propose a defensible action, including anyone who abandons the task in the denominator. I’d also measure time to first valid finding, abandonment before feedback, self-rated mental effort and acceptance of unsupported edits.</p>
 <p>I’d keep the contextual default if it improves successful decisions without more blind acceptance or worse recovery from a bad match. Faster clicks alone wouldn’t justify it. I’d pilot for variance and preregister sample size and decision thresholds before the comparison.</p>
 <small>Additional experiments I’d run next</small>
 {[
 ["Does the layer beat a Skill?","Prompt → Skill → Inline","Give each condition the identical rubric. Track valid findings, false critiques, time to a defensible recommendation and unaided explanations. Offer all three on the next task.","Require a one-point gain on the rubric over a strong Skill with no rise in false critiques or more than 10% extra time. If the difference is negligible, use Skills. If uncertain, gather more evidence."],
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
 ["Prioritize the biggest risk","Pick methods first","Review → Top finding"]
 ].map(([a,b,c])=><figure key={a}><figcaption>{a}</figcaption><span>{b}</span><div>{c}</div></figure>)}</div>
 </section>

 <section id="launch"><small>10 / Distribution and business model</small>
 <h2>From individual expertise to institutional knowledge.</h2>
 <p>First, a PM saves a method that caught something important. Next, a researcher gets paid to publish and maintain it. The bigger opportunity is making a team’s own standards available before anyone asks for a review.</p>
 <figure className="network enterprise"><small>Private workspace · Example</small>
 <h3>@LaunchReadiness <sup>v1.2</sup></h3>
 <Path steps={["Lead sets rule","Claude matches","Owner signs off"]}/>
 <q>Every rollout needs a stop rule.</q><div>§3 · Who can stop the pilot if profit falls?</div></figure>
 <p>I’d test whether teams pay for permissioned standards and fewer repeat review cycles. Anyone can copy a checklist. Defensibility depends on contributors staying involved and teams repeatedly getting better decisions than they could with a prompt.</p>
 <details><summary>Who controls a Lens and the data it sees?</summary>
 <p>Commission methods with written consent, licensing terms, maintenance fees and withdrawal rights. Evaluate against held-out examples before publication. Pin versions and show changes before upgrading.</p>
 <p>Organizations own private methods. Restrict publication to named owners and retrieval to the reader’s existing permissions. Never send drafts to outside authors. Log which version informed a decision and require a human owner to approve it.</p></details>
 <ol className="roadmap">{["MVP · Validate inline review with three methods in one Artifact.","Commission expert frameworks and compare them with generic rubrics.","Open discovery and contribution if authorship earns its place.","Pilot private Lenses with teams that repeat the same reviews.","Expand to research papers, designs and code with domain-specific evaluation."].map((s,i)=><li key={s}><small>0{i+1}</small>{s}</li>)}</ol>
 </section>
 <section id="reflection"><small>11 / Reflection</small>
 <h2>The hardest question came before the review.</h2>
 <p>I spent a lot of time making it easy to switch perspectives. Then I tried the flow as someone who already liked the launch plan. Why would I go looking for a causal inference expert? That’s the moment I want the product to handle.</p>
 <blockquote>The next time I see “sales doubled,” will I ask what else changed before Claude does?</blockquote>
 </section></div></article>;
}
