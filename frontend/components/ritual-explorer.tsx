"use client";

import { useState } from "react";
import Image from "next/image";
import ocean from "@/public/assets/ocean.webp";
import { workflowTabs } from "@/lib/content";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function RitualExplorer() {
  const [active, setActive] = useState(0);
  const current = workflowTabs[active];

  return (
    <Tabs
      className={`ritual-explorer ${current.filterClass}`}
      value={active}
      onValueChange={(v) => setActive(Number(v))}
    >
      <div className="ritual-visual">
        <Image
          key={current.title}
          src={ocean}
          alt="Ocean water ripples representing daily campus water flow"
          fill
          placeholder="blur"
          sizes="(max-width:760px) 100vw, 50vw"
        />
        <span className="image-note">
          <span>{current.note}</span>
          <span>0{active + 1} / 03</span>
        </span>
        {active === 2 && (
          <div className="rest-seal" aria-hidden="true">
            <span>
              spot
              <br />
              excess.
            </span>
          </div>
        )}
      </div>
      <div className="ritual-content">
        <p className="eyebrow">Built for clarity. Backed by Java.</p>
        <h2>
          Follow your
          <br />
          <em>daily flow.</em>
        </h2>
        <TabsList className="ritual-tabs" aria-label="Explore the workflow">
          {workflowTabs.map((item, i) => (
            <TabsTrigger value={i} key={item.title}>
              <small>0{i + 1}</small>
              {item.title}
              <span aria-hidden="true">{i < 2 ? "→" : "↺"}</span>
            </TabsTrigger>
          ))}
        </TabsList>
        {workflowTabs.map((item, i) => (
          <TabsContent
            className="ritual-description"
            key={item.title}
            value={i}
          >
            <h3>{item.sub}</h3>
            <p>{item.text}</p>
          </TabsContent>
        ))}
        <p className="ritual-footnote">
          No silent zeroes. No hidden math.
          <br />
          Just accurate daily water accountability.
        </p>
      </div>
    </Tabs>
  );
}
