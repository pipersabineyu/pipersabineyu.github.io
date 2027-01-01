import type { Metadata } from "next";
import Image from "next/image";
import { profile } from "@/lib/profile";

import { StampBook } from "./StampBook";
import "./about.css";

export const metadata: Metadata = { title: `About — ${profile.name}` };

function years(period: string) {
  const dates = period.match(/\d{4}/g);
  return dates ? dates.join("–") : period;
}

export default function AboutPage() {
  const founding = profile.experience.find(job => job.org === "AnswersAI");
  return (
    <article className="about-page">
      <div className="about-spread">
        <Image className="about-photo" src="/media/home/photocube.png" alt="Piper smiling in the stands at the ballpark" width={480} height={640} loading="eager" />
        <div className="about-writing">
          <h1>Hi, I’m Piper.</h1>
          <p>
            I’m a product manager who got my start selling art. I was 16 when I started my <span className="first-company">first company</span>, and my favorite part of every order was asking, “Who’s it for?”
          </p>
          <p>
            If it was for your best friend, I wanted to hear your inside jokes. There was usually a good drawing in there somewhere.
          </p>
          <p>
            I joined Silicon Valley School of Design to build on my <a href={profile.instagram}>design background</a>. I’d show someone a prototype and end up way more interested in a problem they’d mentioned in passing. That’s what drew me to product.
          </p>
          <p>
            On the <a href={profile.acquisitionSource}>founding team at AnswersAI</a>, we built for that moment when you’re staring at a textbook thinking, “Wait, how’d they get from step two to step three?” You could ask that out loud, right on the page.
          </p>
          <p>Off the clock, I crochet plushies and play tennis at questionable hours.</p>
          <p>What are you working on? <a href={`mailto:${profile.email}`}>Tell me about it.</a></p>
        </div>
      </div>
      <div className="about-cv">
          {founding && (
            <section className="about-founder">
              <h2>Founding team</h2>
              <div className="about-founding">
                <h3>{founding.org}</h3>
                <span title={founding.period}>{years(founding.period)}</span>
              </div>
              <p>{founding.role}</p>
              <a href={profile.acquisitionSource}>Exited to Quizlet · 2M+ users ↗</a>
            </section>
          )}
          <section className="about-history">
            <h2>Work history</h2>
            {profile.experience.filter(job => job !== founding).map(job => (
              <div key={job.org}>
                <span title={job.period}>{years(job.period)}</span>
                <h3>{job.org}</h3>
                <p>{job.role}</p>
              </div>
            ))}
          </section>
          <section className="education">
            <h2>Education</h2>
            {profile.education.map(edu => (
              <div key={edu.org}>
                <h3>{edu.org}</h3>
                <p>{edu.detail}</p>
              </div>
            ))}
          </section>
      </div>
      <StampBook />
    </article>
  );
}
