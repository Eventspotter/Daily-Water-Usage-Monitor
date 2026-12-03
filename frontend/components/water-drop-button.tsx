"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { createPortal } from "react-dom";

interface WaterDropButtonProps {
  href: string;
  className?: string;
  children: React.ReactNode;
}

export function WaterDropButton({
  href,
  className = "button light",
  children,
}: WaterDropButtonProps) {
  const router = useRouter();
  const btnRef = useRef<HTMLButtonElement>(null);
  const [animating, setAnimating] = useState(false);
  const [origin, setOrigin] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });

  useEffect(() => {
    router.prefetch(href);
  }, [router, href]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (animating) return;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      router.push(href);
      return;
    }

    const rect = btnRef.current?.getBoundingClientRect();
    const startX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const startY = rect ? rect.top + rect.height / 2 : window.innerHeight / 3;

    setOrigin({ x: startX, y: startY });
    setAnimating(true);

    // Navigate right as the splash wash peaks, using View Transitions when available
    setTimeout(() => {
      if (typeof document.startViewTransition === "function") {
        document.startViewTransition(() => {
          router.push(href);
        });
      } else {
        router.push(href);
      }
    }, 920);
  };

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={handleClick}
        className={className}
      >
        {children}
      </button>

      {animating &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="water-drop-overlay"
            aria-hidden="true"
            style={
              {
                "--drop-x": `${origin.x}px`,
                "--drop-y": `${origin.y}px`,
              } as React.CSSProperties
            }
          >
            {/* Falling water droplet */}
            <svg
              className="water-drop-svg"
              viewBox="0 0 32 44"
              fill="none"
            >
              <path
                d="M16 2C16 2 3 18.5 3 28.5C3 35.9558 8.8203 42 16 42C23.1797 42 29 35.9558 29 28.5C29 18.5 16 2 16 2Z"
                fill="url(#dropGrad)"
              />
              <ellipse
                cx="11.5"
                cy="25.5"
                rx="2.5"
                ry="5"
                transform="rotate(-18 11.5 25.5)"
                fill="rgba(255,255,255,0.45)"
              />
              <defs>
                <linearGradient
                  id="dropGrad"
                  x1="16"
                  y1="2"
                  x2="16"
                  y2="42"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#a8e0f0" />
                  <stop offset="1" stopColor="#1e6f8c" />
                </linearGradient>
              </defs>
            </svg>

            {/* Ground splash crown (liquid burst) */}
            <svg
              className="water-splash-crown"
              viewBox="0 0 240 120"
              fill="none"
            >
              <path
                d="M20 116 Q55 112 72 78 Q82 56 88 84 Q98 106 108 62 Q120 16 132 62 Q142 106 152 84 Q158 56 168 78 Q185 112 220 116 Q175 118 120 118 Q65 118 20 116 Z"
                fill="url(#splashCrownGrad)"
              />
              <circle cx="54" cy="52" r="5" fill="#e0f7ff" />
              <circle cx="88" cy="30" r="6" fill="#e0f7ff" />
              <circle cx="120" cy="10" r="7" fill="#ffffff" />
              <circle cx="152" cy="30" r="6" fill="#e0f7ff" />
              <circle cx="186" cy="52" r="5" fill="#e0f7ff" />
              <defs>
                <linearGradient
                  id="splashCrownGrad"
                  x1="120"
                  y1="16"
                  x2="120"
                  y2="118"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#e0f7ff" stopOpacity="0.95" />
                  <stop offset="0.55" stopColor="#7ccce5" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#1e6f8c" stopOpacity="0.4" />
                </linearGradient>
              </defs>
            </svg>

            {/* Ground splash rings */}
            <div className="water-splash-ring water-splash-ring--1" />
            <div className="water-splash-ring water-splash-ring--2" />

            {/* Splash droplets */}
            <span className="splash-particle splash-particle--1" />
            <span className="splash-particle splash-particle--2" />
            <span className="splash-particle splash-particle--3" />
            <span className="splash-particle splash-particle--4" />
            <span className="splash-particle splash-particle--5" />

            {/* Screen wash */}
            <div className="water-splash-wash" />
          </div>,
          document.body
        )}
    </>
  );
}
