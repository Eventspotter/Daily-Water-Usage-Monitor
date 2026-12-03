import { cn } from "cn";

/** Renders the 水 (mizu) kanji mark in currentColor using the transparent PNG mask. */
export function KanjiMark({ className }: { className?: string }) {
  return <span className={cn("kanji-mark", className)} aria-hidden="true" />;
}
