"use client";

import { useState } from "react";
import Link from "next/link";
import { locationPreviews } from "@/lib/content";
import { KanjiMark } from "@/components/kanji-mark";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

export function VisitSelector() {
  const [active, setActive] = useState(0);
  const current = locationPreviews[active];

  return (
    <div className="visit-selector">
      <ToggleGroup
        className="visit-choices"
        orientation="vertical"
        aria-label="Inspect a campus location"
        value={[String(active)]}
        onValueChange={(v) => {
          if (v.length) setActive(Number(v[0]));
        }}
      >
        {locationPreviews.map((item, i) => (
          <ToggleGroupItem value={String(i)} key={item.id}>
            <span className="visit-number">0{i + 1}</span>
            <span>
              <strong>{item.name}</strong>
              <small>
                {item.category} · {item.status}
              </small>
            </span>
            <span className="visit-choice-price">
              {item.usageLitres.toLocaleString()} L
            </span>
            <span className="visit-indicator" aria-hidden="true">
              ↗︎
            </span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <div className="visit-detail" aria-live="polite">
        <div className="sun-dial" aria-hidden="true">
          <div />
          <span className="dial-inner">
            <KanjiMark className="dial-kanji" />
            <small>{current.percent}%</small>
          </span>
        </div>
        <p className="eyebrow">{current.status}</p>
        <h3>{current.name}</h3>
        <p>{current.summary}</p>
        <div className="visit-meta">
          <span>{current.metaPrimary}</span>
          <span>{current.metaSecondary}</span>
        </div>
        <Button
          nativeButton={false}
          render={<Link href="/monitor" />}
        >
          Inspect in live monitor <span aria-hidden="true">↗︎</span>
        </Button>
        <span className="micro">
          {current.excessLitres > 0
            ? `+${current.excessLitres.toLocaleString()} L above target · sample snapshot`
            : `${(current.targetLitres - current.usageLitres).toLocaleString()} L under target · sample snapshot`}
        </span>
      </div>
    </div>
  );
}
