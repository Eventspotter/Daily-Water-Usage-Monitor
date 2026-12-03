"use client";

import { Fragment } from "react";

/** Two identical, viewport-wide groups make the loop seamless at any width. */
export function Marquee({
  items,
  className,
  separator,
}: {
  items: string[];
  className: string;
  separator: string;
}) {
  return (
    <div className={`${className} marquee`}>
      <p className="sr-only">{items.join(" · ")}</p>
      <div className="marquee-viewport" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {items.map((item) => (
                <Fragment key={item}>
                  <span>{item}</span>
                  <span className="marquee-separator">{separator}</span>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
