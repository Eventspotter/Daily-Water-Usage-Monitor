import Link from "next/link";
import { brand } from "@/lib/content";
import { KanjiMark } from "@/components/kanji-mark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <Link className="footer-wordmark" href="/">
          <KanjiMark className="footer-kanji" />
          {brand.name}
          <span aria-hidden="true">↗︎</span>
        </Link>
        <p>
          {brand.tagline}
          <br />
          {brand.location}
        </p>
        <div>
          <Link href={brand.monitorPath}>Open live monitor</Link>
          <Link href="/#ritual">Daily workflow</Link>
          <Link href="/#visits">Location targets</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>©︎ 2026 {brand.name} · Daily Water Usage Monitor.</p>
        <nav aria-label="Page sections">
          <Link href="/#place">Overview</Link>
          <Link href="/#ritual">Workflow</Link>
          <Link href="/#visits">Locations</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>
      </div>
    </footer>
  );
}
