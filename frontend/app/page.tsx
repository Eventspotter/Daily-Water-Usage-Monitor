import Image from "next/image";
import Link from "next/link";
import ocean from "@/public/assets/ocean.webp";
import { KanjiMark } from "@/components/kanji-mark";
import { Marquee } from "@/components/marquee";
import { WaterRipple } from "@/components/water-ripple";
import { RitualExplorer } from "@/components/ritual-explorer";
import { VisitSelector } from "@/components/visit-selector";
import { Pause } from "@/components/pause";
import { FaqPreview } from "@/components/faq-preview";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TypedText } from "@/components/typed-text";
import { TopographicContours } from "@/components/topographic-contours";

export default function Home() {
  return (
    <>
      <section className="maree-hero" aria-labelledby="hero-title">
        <Image
          src={ocean}
          alt="Deep blue ocean water ripples and foam"
          fill
          preload
          placeholder="blur"
          sizes="100vw"
        />
        <div className="hero-shade" />
        <div className="maree-hero-content">
          <p className="eyebrow">MIZU · HOSTEL WATER MONITORING</p>
          <h1 id="hero-title">
            Know where your
            <br />
            <TypedText phrases={["water goes.", "litres go.", "targets sit.", "excess hides."]} />
          </h1>
          <p>
            Daily readings. Clear location targets.
            <br />
            Track campus consumption and spot excess early.
          </p>
          <Button
            variant="unstyled"
            className="button light"
            nativeButton={false}
            render={<Link href="/monitor" />}
          >
            Open live monitor <span aria-hidden="true">↗︎</span>
          </Button>
        </div>
        <div className="hero-bottom">
          <span>
            EVERY READING.
            <br />
            CLEARLY MEASURED.
          </span>
          <a
            href="#place"
            className="scroll-link"
            aria-label="Explore how Mizu works"
          >
            Scroll a little slower <span aria-hidden="true">↓</span>
          </a>
          <WaterRipple />
        </div>
      </section>

      <Marquee
        className="maree-strip"
        separator="·"
        items={[
          "RECORD DAILY LITRES.",
          "COMPARE LOCATIONS.",
          "CONFIGURE TARGETS.",
          "SPOT EXCESS EARLY.",
        ]}
      />

      <section id="place" className="place-section section-pad" data-reveal style={{ position: "relative", overflow: "hidden" }}>
        <TopographicContours />
        <div className="place-lead">
          <p className="eyebrow">Green campus water accountability</p>
          <h2>
            Every drop counts.
            <br />
            <em>See it clearly.</em>
          </h2>
          <span className="little-sun little-kanji" aria-hidden="true">
            <KanjiMark className="little-kanji-mark" />
          </span>
        </div>
        <div className="place-description">
          <p>
            A daily water monitor built for hostels, canteens, and academic
            blocks. Made for facilities teams who want honest numbers without
            spreadsheet guesswork.
          </p>
          <p>
            Each reading captures daily litres used per location, checks it
            against configurable targets, and keeps missing days distinct from
            zero usage.
          </p>
          <Button
            variant="link"
            nativeButton={false}
            render={<Link href="/monitor" />}
          >
            Launch the monitor <span aria-hidden="true">↗︎</span>
          </Button>
        </div>
      </section>

      <section id="ritual" className="ritual-section" data-reveal>
        <RitualExplorer />
      </section>

      <section className="small-things section-pad" data-reveal>
        <p className="eyebrow">THE ESSENTIALS, ALREADY ENGINEERED</p>
        <div>
          <Card>
            <span className="line-icon" aria-hidden="true">
              ≈
            </span>
            <h3>Exact decimal math.</h3>
            <p>
              BigDecimal arithmetic in Java.
              <br />
              Rounded consistently to two places.
            </p>
          </Card>
          <Card>
            <span className="line-icon sun kanji-line-icon" aria-hidden="true">
              <KanjiMark className="card-kanji-mark" />
            </span>
            <h3>Honest averages.</h3>
            <p>
              Divided by reporting locations.
              <br />
              Unrecorded days stay distinct.
            </p>
          </Card>
          <Card>
            <span className="line-icon" aria-hidden="true">
              ∿
            </span>
            <h3>Instant warnings.</h3>
            <p>
              Per-location litre targets.
              <br />
              Excess flagged the moment it hits.
            </p>
          </Card>
        </div>
      </section>

      <section id="visits" className="visits-section section-pad" data-reveal>
        <div className="section-heading">
          <div>
            <p className="eyebrow">DAILY OVERVIEW BY BUILDING</p>
            <h2>
              How much did each
              <br />
              <em>location use?</em>
            </h2>
          </div>
          <p>
            8,420 L across four buildings.
            <br />
            One clear alert on Hostel B.
          </p>
        </div>
        <VisitSelector />
      </section>

      <section className="pause-section section-pad">
        <Pause />
      </section>

      <section className="gather-section">
        <div className="gather-copy" data-reveal>
          <p className="eyebrow">BUILT ON SPRING BOOT &amp; H2 PERSISTENCE</p>
          <h2>
            Some leaks
            <br />
            are better
            <br />
            <em>caught early.</em>
          </h2>
          <p>
            Compare 366 days of history, adjust building targets on the fly, and
            inspect daily campus summaries through a clean REST API.
          </p>
          <Button nativeButton={false} render={<Link href="/monitor" />}>
            Record a reading <span aria-hidden="true">↗︎</span>
          </Button>
          <span className="micro">JAVA 17 CORE · SPRING BOOT · H2 STORAGE</span>
        </div>
        <div className="gather-image">
          <Image
            src={ocean}
            alt="Clear moving ocean water representing sustainable campus water stewardship"
            fill
            sizes="(max-width:760px) 100vw, 52vw"
            placeholder="blur"
          />
          <div className="gather-note">
            8,420 L total today.
            <br />
            +720 L flagged at Hostel B.
          </div>
        </div>
      </section>

      <FaqPreview />

      <section className="maree-final section-pad" data-reveal>
        <div className="final-waves" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <p className="eyebrow">CONSERVATION STARTS WITH VISIBILITY.</p>
        <h2>
          Track every
          <br />
          <em>single litre.</em>
        </h2>
        <Button nativeButton={false} render={<Link href="/monitor" />}>
          Open live monitor <span aria-hidden="true">↗︎</span>
        </Button>
        <p className="micro">
          MIZU · PROBLEM STATEMENT 19 · SUSTAINABLE GREEN CAMPUS
        </p>
      </section>
    </>
  );
}
