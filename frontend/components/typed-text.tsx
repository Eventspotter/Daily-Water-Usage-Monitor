"use client";

import { useEffect, useState } from "react";

interface TypedTextProps {
  phrases?: string[];
  holdMs?: number;
  eraseMs?: number;
  typeMs?: number;
}

export function TypedText({
  phrases = ["water goes.", "litres go.", "targets sit.", "excess hides."],
  holdMs = 2600,
  eraseMs = 35,
  typeMs = 60,
}: TypedTextProps) {
  const [index, setIndex] = useState(0);
  const [charCount, setCharCount] = useState(phrases[0]?.length ?? 0);
  const [phase, setPhase] = useState<"hold" | "erase" | "type">("hold");

  useEffect(() => {
    const word = phrases[index] ?? "";
    let timer: ReturnType<typeof setTimeout>;

    if (phase === "hold") {
      timer = setTimeout(() => setPhase("erase"), holdMs);
    } else if (phase === "erase") {
      if (charCount > 0) {
        timer = setTimeout(() => setCharCount((c) => c - 1), eraseMs);
      } else {
        timer = setTimeout(() => {
          setIndex((i) => (i + 1) % phrases.length);
          setPhase("type");
        }, 200);
      }
    } else {
      if (charCount < word.length) {
        timer = setTimeout(() => setCharCount((c) => c + 1), typeMs);
      } else {
        setPhase("hold");
      }
    }

    return () => clearTimeout(timer);
  }, [index, charCount, phase, phrases, holdMs, eraseMs, typeMs]);

  return (
    <span
      className="typed-container"
      style={{ position: "relative", display: "inline-block" }}
    >
      {/* Ghost text reserves maximum layout dimensions to prevent layout shift */}
      {phrases.map((p) => (
        <em
          key={p}
          style={{ visibility: "hidden", height: 0, display: "block" }}
          aria-hidden="true"
        >
          {p}
        </em>
      ))}
      <em style={{ position: "absolute", left: 0, top: 0 }}>
        {(phrases[index] ?? "").slice(0, charCount)}
        <span
          className="typed-caret"
          aria-hidden="true"
          style={{
            borderRight: "2px solid currentColor",
            marginLeft: 2,
          }}
        />
      </em>
    </span>
  );
}
