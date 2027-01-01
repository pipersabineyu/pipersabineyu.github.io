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
            I’m a product manager with a <a href={profile.instagram}>design background</a>. I like building things I wish I had, like a way to find our dinner plans without scrolling back 80 messages in the group chat.
          </p>
          <p>
            I grew up making art and started my <span className="first-company">first company</span> selling it at 16. Later, I joined Silicon Valley School of Design, a product design accelerator. I still like to hand someone a rough prototype and see what they tap first. It tells me what they expect the product to do before I say a word.
          </p>
          <p>
            One of my favorite things we built on the <a href={profile.acquisitionSource}>founding team at AnswersAI</a> was a way to talk to your textbook. You could ask how a solution got from one step to the next without leaving the page.
          </p>
          <p>I sang opera for nine years. These days I’m mostly making pottery, crocheting plushies, and playing late-night tennis.</p>
          <p><a href={`mailto:${profile.email}`}>Say hi ↗</a></p>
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
