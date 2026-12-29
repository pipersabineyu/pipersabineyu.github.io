"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/lib/profile";

export function Nav() {
  const path = usePathname();
  return (
    <header className="masthead">
      <nav className="spread">
        {path.startsWith("/work/") && (
          <Link href="/" aria-label="Back to projects" className="study-back">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19 12H5m7 7-7-7 7-7" />
            </svg>
          </Link>
        )}
        <Link className="signature" href="/">{profile.name}, <span className="role">AI Product Builder</span></Link>
        <Link href="/experiments" aria-current={path === "/experiments" ? "page" : undefined}>Experiments</Link>
        <Link href="/about" aria-current={path === "/about" ? "page" : undefined}>About</Link>
      </nav>
    </header>
  );
}
