"use client";

import { useEffect, useState } from "react";
import { Toggle } from "@/components/ui/toggle";

export function Pause() {
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => (s + 1) % 10), 1000);
    return () => clearInterval(id);
  }, [running]);

  return (
    <div className={`pause-widget ${running ? "running" : ""}`}>
      <div className="breathing-orbit" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="pause-widget-copy">
        <p className="eyebrow">Before a drop goes unnoticed</p>
        <h2>
          {running
            ? seconds < 4
              ? "Measure calmly."
              : "Review cleanly."
            : "Steady the flow."}
        </h2>
        <p>
          {running
            ? "Concentric water rings pulse in a calm 10-second cadence."
            : "Small daily checks prevent quiet leaks from becoming campus waste."}
        </p>
        <Toggle
          className="text-link"
          pressed={running}
          onPressedChange={(value) => {
            setRunning(value);
            setSeconds(0);
          }}
        >
          {running ? "Pause the pulse" : "Watch the water rhythm"}{" "}
          <span aria-hidden="true">{running ? "Ⅱ" : "↗︎"}</span>
        </Toggle>
        <span className="sr-only" role="status">
          {running
            ? "Water rhythm animation started."
            : "Water rhythm animation stopped."}
        </span>
      </div>
    </div>
  );
}
