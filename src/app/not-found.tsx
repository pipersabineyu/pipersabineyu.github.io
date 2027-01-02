import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found | Piper Yu",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="missing-page" aria-labelledby="missing-title">
      <div className="missing-number" aria-hidden="true">
        4<span><i /><i /><i /></span>4
      </div>
      <h1 id="missing-title">I think we got ghosted.</h1>
      <p>This page has been typing for years.</p>
      <a href="/"><span aria-hidden="true">←</span> Back to home</a>
    </section>
  );
}
