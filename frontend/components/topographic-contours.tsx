import { useMemo } from "react";

export function generateTopographicPaths(
  loopCount = 12,
  vertexCount = 14,
  cx = 640,
  cy = 330
): string[] {
  const paths: string[] = [];

  for (let k = 0; k < loopCount; k++) {
    const r0 = 46 + k * 40;
    const centerOffsetX = cx - k * 9;
    const centerOffsetY = cy + k * 5;
    const pts: [number, number][] = [];

    for (let j = 0; j < vertexCount; j++) {
      const a = (j / vertexCount) * Math.PI * 2;
      const r =
        r0 *
        (1 +
          0.16 * Math.sin(3 * a + k * 0.45) +
          0.08 * Math.sin(5 * a + 1.3 + k * 0.28));
      pts.push([
        centerOffsetX + Math.cos(a) * r * 1.35,
        centerOffsetY + Math.sin(a) * r * 0.82,
      ]);
    }

    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    const N = pts.length;
    for (let j = 0; j < N; j++) {
      const p0 = pts[(j - 1 + N) % N];
      const p1 = pts[j];
      const p2 = pts[(j + 1) % N];
      const p3 = pts[(j + 2) % N];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    paths.push(d + "Z");
  }

  return paths;
}

interface TopographicContoursProps {
  className?: string;
  loopCount?: number;
}

export function TopographicContours({
  className = "",
  loopCount = 12,
}: TopographicContoursProps) {
  const paths = useMemo(() => generateTopographicPaths(loopCount), [loopCount]);

  return (
    <svg
      className={className}
      viewBox="0 0 1280 660"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity: 0.14,
      }}
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          stroke="currentColor"
          strokeWidth={1}
          strokeDasharray="6 6"
          style={{
            animation: `contourDrift ${18 + i * 2}s linear infinite`,
          }}
        />
      ))}
    </svg>
  );
}
