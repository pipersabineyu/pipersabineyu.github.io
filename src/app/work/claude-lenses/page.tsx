import type { Metadata } from "next";
import Image from "next/image";
import { CaseStudyNav } from "@/components/CaseStudyNav";
import { CaseVideo } from "@/components/CaseVideo";
import { getProject } from "@/lib/projects";
import { Review, Viewer } from "./Lab";
import "./lenses.css";

const project=getProject("claude-lenses")!;
export const metadata:Metadata={title:project.title+" — Claude Lenses",description:project.blurb};
const chapters=[["review","Try Lenses"],["margin","Meet Margin"],["why","The opportunity"],["landscape","What exists"],["decisions","Product decisions"],["tests","Validation"],["hardware","Hardware trade-offs"],["launch","Launch plan"]].map(([id,label])=>({id,label}));
function Still({frame,alt}:{frame:number;alt:string}){
 return <Image width={1280} height={720} src={"/media/claude-lenses/scene-"+frame+".webp"} alt={alt}/>;
}
function Choices({items}:{items:string[][]}){
 return <dl>{items.map(([title,body])=><div key={title}><dt>{title}</dt><dd>{body}</dd></div>)}</dl>;
}
function Sketch({type}:{type:number}){
 return <svg viewBox="0 0 200 148" aria-hidden="true">
 {type===0?[0,1,2].map(n=><g key={n} transform={"translate(32 "+(20+n*38)+")"}><rect width="136" height="31" rx="5" fill="#fffcf6"/><circle cx="17" cy="15" r="8" fill={["#b74521","#31579a","#366552"][n]}/><path d="M34 13h60m-60 6h32m48-3h10m-5-5v10" stroke="#594f46" /></g>):
 <g transform={type===2?"translate(19 0)":"translate(-3 0)"}>
 {type===2&&<><rect x="20" y="10" width="120" height="128" rx="9" fill="#fffbef" stroke="#b39b81"/><circle cx="32" cy="72" r="7" fill="#db602a"/><rect x="143" y="26" width="4" height="94" rx="2" fill="#282319"/></>}
 <rect x="44" y="18" width="88" height="112" fill={type===2?"#eae4d8":"#fffdf8"}/>
 <path d="M54 35h44" stroke="#43352c" strokeWidth="5"/>
 <rect x="52" y="60" width="62" height="9" fill="#fabf96"/>
 {[0,1,2,3,4,5,6].map(n=><path key={n} d={"M55 "+(48+n*8)+"h"+(n%3===2?48:65)} stroke="#887c6b" strokeWidth="2"/>)}
 {type===1?<><path d="M112 64h32" stroke="#b74521"/><rect x="140" y="51" width="49" height="30" fill="#b74521"/><path d="M147 60h32m-32 6h22" stroke="white"/></>:<path d="M54 110h60m-60 6h30" stroke="#b74521" strokeWidth="3"/>}
 </g>}
 </svg>;
}
export default function Page(){
 return <article className="study lenses">
 <header className="study-lead"><div><small>{project.company}</small><h1>{project.title}</h1><p className="study-pitch">{project.blurb}</p></div>
 <div className="study-hero" data-project={project.slug}>
  <CaseVideo className="cover-reel story" src={project.coverReel} poster={project.cover} muted playsInline controls loop aria-label="Claude Lenses, two perspectives on a holiday rollout"/>
  <CaseVideo className="cover-reel story mobile-story" src="/media/claude-lenses/highlight-mobile.mp4" poster="/media/claude-lenses/poster-mobile.webp" muted playsInline controls loop aria-label="Claude Lenses, two perspectives on a holiday rollout"/>
 </div></header>
 <CaseStudyNav items={chapters}/>
 <div className="study-content">
 <div className="lens-meta">
  <div><small>Timeline</small>{project.timeframe}</div>
  <div><small>Role</small>{project.role}</div>
  <div><small>Team</small>{project.team}</div>
  <div><small>Tools</small>{project.tools}</div>
 </div>
 <section id="review"><small>Try Claude Lenses · Illustrative scenario</small>
 <h2>Would you bet $2M on the holidays?</h2>
 <p>Choose a recommendation or ask Claude to find a plan that addresses both concerns.</p>
 <Review/>
 </section>
 <section id="margin"><small>Experimental hardware</small><h2>What if changing your mind felt like turning a page?</h2>
 <p>Margin takes a long Claude Artifact off your laptop. Turn the orange dial to see another critique without losing your place. Circle a claim and write a question to send back to Claude.</p>
 <Viewer/>
 </section>
 <section id="why"><small>My bet for 2027</small><h2>The same numbers can justify opposite decisions.</h2>
 <p>Growth is willing to lose money on the first order if shoppers return. Finance has to pay for shipping today. The disagreement comes down to how long the business can wait to earn that money back.</p>
 <figure className="lens-reveal"><small>The question that changed the plan</small><h3>Could a <mark>larger basket</mark> pay for shipping on the first order?</h3><div>$23 more in the cart × 40% margin = $9.20 toward a $9 delivery.</div></figure>
 <p>That’s where the $75 threshold comes from. A typical cart is $52. The test tells us whether shoppers add enough to cover delivery or simply leave.</p>
 <details><summary>Who would use Lenses first?</summary><p>Product managers preparing launch reviews and analysts writing investment recommendations make these calls repeatedly. Their teams can compare the draft, the decision and the outcome. I’d study code, design and classroom reviews separately because each needs different context.</p></details>
 </section>
 <section id="landscape"><small>Secondary research</small><h2>Make a way of thinking as easy to select as a visual style.</h2>
 <p>What caught my eye about <a href="https://blog.google/innovation-and-ai/products/gemini-app/nano-banana-3-gemini-app/">Gemini’s custom styles</a> was the shortcut. You can choose a look without knowing how to describe it. Could someone choose a review method without knowing every question an expert would ask?</p>
 <div className="lens-pair"><figure><div className="lens-art">Aa</div><figcaption>Gemini · Apply a look</figcaption></figure><figure><div className="lens-art"><mark>Profitable?</mark></div><figcaption>Lenses · Apply a test</figcaption></figure></div>
 <details><summary>What Claude already supports</summary>
 <p><a href="https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory">Skills and connectors</a> can carry a method and bring in source material. <a href="https://support.claude.com/en/articles/9517075-what-are-projects">Projects</a> hold shared context. A <a href="https://claude.com/marketplace/plugins">plugin marketplace</a> already helps people discover workflows.</p>
 <p>Claude also has <a href="https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them">Artifacts</a> and <a href="https://claude.com/changelog/claude-for-word-redlining">tracked edits in Word</a>. I’d build on those patterns. The missing interaction I’d test is pinning two competing judgments to the same draft and keeping both rationales visible as you decide.</p></details>
 </section>
 <section id="decisions"><small>Product decisions</small><h2>Where should the expertise live?</h2>
 <div className="lens-directions">{["Prompt library","Review layers","Reading tablet"].map((label,i)=><figure key={label}><Sketch type={i}/><figcaption>{label}</figcaption></figure>)}</div>
 <p>A library would be cheap to expand, but a Skill could already deliver the instructions. A tablet adds a manufacturing bet before we know if the method works. I’d ship review layers inside Artifacts first, with a Skill supplying each rubric.</p>
 <h3>Keep the disagreement visible</h3>
 <p>A prompt like “critique this” can produce a long list of caveats. Lenses puts two recommendations beside the same passage, each with its own goal and assumptions. The reader can pick one, reject both or ask for a third option.</p>
 </section>
 <section id="tests"><small>Proposed studies · No results yet</small><h2>Would a better prompt work just as well?</h2>
 <p>Give PMs the same pilot results but change one constraint. One team has cash for a year. Another has eight weeks. Does the recommendation change for a reason the PM can defend?</p>
 <ol>{[
 ["Does the decision improve?","Chat → Skill → Lenses","Hold the model and rubric constant. Have reviewers score decisions blind on the trade-offs considered, the assumptions tested and when the team would reverse course. If a Skill ties, ship the Skill."],
 ["How much feedback at once?","Chat → Notes → Switch → Compare","Compare chat, sequential notes, one Lens at a time and side-by-side review. Include conflicting advice. Can readers explain their decision a day later? Ask which view they’d choose again."],
 ["Does the dial earn a device?","Laptop → Tablet + pen → Margin","Run a six-week crossover, two weeks per device, with the same documents and software. Compare quality per minute, interruptions and workload. Then offer free choice. Track repeat use, what stays in the drawer and willingness to pay at a real price."]
 ].map(([title,arms,body])=><li key={title}><h3>{title}</h3><strong>{arms}</strong><p>{body}</p></li>)}</ol>
 </section>
 <section id="hardware"><small>Hardware feasibility</small><h2>Margin has to replace something.</h2>
 <Still frame={53} alt="An ivory Margin tablet beside a hand on its dial"/>
 <p>A watch can surface a question. Headphones can read it aloud. A phone can show a sentence. For a twenty-page report I want to see the passage, its context and my own marks together.</p>
 <details><summary>Hardware alternatives and sources</summary><Choices items={[
 ["Paper + smart pen","Paper is easy to mark up. A Livescribe pen can digitize notes. Linking each mark to a changing passage remains the hard part."],
 ["Laptop","The strongest baseline for checking sources and editing. Switching windows competes with sustained reading."],
 ["iPad + Pencil","An app could handle handwriting and touch-based switching today. This is the first hardware test I’d run."],
 ["E-paper tablet","A reMarkable already offers focused reading and pen input. Margin’s bet is that persistent review layers and a dial save enough effort to matter."]
 ]}/>
 <p className="lens-caption">Hardware references &nbsp; <a href="https://www.livescribe.com/en-us/faq/online_help/Maps/Smartpen/about-your-livescribe-smartpen.html">Livescribe</a> · <a href="https://support.apple.com/en-euro/guide/ipad/ipadc55b6c7a/ipados">Apple Pencil</a> · <a href="https://remarkable.com/products/remarkable-paper/pro">reMarkable</a></p></details>
 <div className="lens-pair"><Still frame={65} alt="Textured orange rotary dial"/><Still frame={460} alt="Charcoal pen marking the document"/></div>
 <h3>A dial takes up space. What does it buy?</h3>
 <p>Touch is cheaper and works on either edge. A dial gives each Lens a physical stop and keeps fingers clear of the text. Test it with both hands, limited dexterity and enlarged type. Keep touch and keyboard alternatives.</p>
 <details><summary>Engineering assumptions to test</summary>
 <Choices items={[
 ["Display & power","Preload critiques and refresh only the marked area. Measure ghosting, dial latency and battery drain during long sessions. Test reflow at eight inches."],
 ["Ink & authorship","Keep raw strokes and confirm recognition before sending. Label handwritten notes and machine suggestions separately, even in monochrome."],
 ["Offline & sync","Bind comments to a passage and revision. Queue ink offline. On reconnect, ask the reader to reattach marks if the text changed."],
 ["Private documents","Honor workspace permissions, encrypt the cache, expire offline access and require reauthentication before syncing sensitive work."]
 ]}/>
 </details><p>If existing tablets match Margin on quality, focus and repeat use, I’d stop at the app.</p>
 </section>
 <section id="launch"><small>Launch plan</small><h2>Start with one review worth repeating.</h2>
 <Choices items={[
 ["01  Claude","Start with Growth and Finance in Artifacts. Track repeat decisions where reviewers can explain the trade-off a week later."],
 ["02  Experts","Commission qualified reviewers. License tested methods for a fee, credit the author and publish examples, limits and changes."],
 ["03  Teams","Offer private, versioned standards on team plans. Give owners approval rights and a record of which rubric informed a decision."],
 ["04  Tablets","Offer pen review on existing devices. Look for people who return to it every week without prompting."],
 ["05  Margin","Only fund dedicated hardware if it beats that app, replaces a device and earns demand at a sustainable price."]
 ]}/>
 <p>The most valuable change in this proposal was a smaller commitment. The team gets a holiday test and a reason to say no to the full rollout if profit per visitor falls.</p>
 <Still frame={594} alt="Margin with a handwritten question beside a laptop and coffee in afternoon light"/>
 <h2>See your work differently.</h2>
 </section></div></article>;
}

