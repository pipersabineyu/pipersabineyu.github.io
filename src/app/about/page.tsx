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
            I’m a product manager with a soft spot for messy workarounds. Show me the spreadsheet you built because three apps almost did the job, and I’m all ears.
          </p>
          <p>
            At 16, running my <span className="first-company">first company</span>, I couldn’t wait to get my ideas into people’s hands. To build on my <a href={profile.instagram}>design background</a>, I joined Silicon Valley School of Design, where I learned how much a rough prototype could tell me. Seeing where people get stuck shapes what I think we should build.
          </p>
          <p>
            Ever wish you could ask your textbook, “Wait, how did you get from step two to step three?” On the <a href={profile.acquisitionSource}>founding team at AnswersAI</a>, we made it possible to ask out loud without leaving the page. Over two million people used AnswersAI.
          </p>
          <p>Off the clock, I crochet plushies and play tennis at questionable hours.</p>
          <p>Have an idea you can’t stop thinking about? <a href={`mailto:${profile.email}`}>I’d love to hear it.</a></p>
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
