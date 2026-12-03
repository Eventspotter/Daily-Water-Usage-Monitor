"use client";

import Link from "next/link";
import { useState } from "react";
import { brand, nav } from "@/lib/content";
import { KanjiMark } from "@/components/kanji-mark";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label={`${brand.name}, home`}>
          <KanjiMark className="wordmark-kanji" />
          <span>{brand.name}</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Button
            className="header-cta"
            nativeButton={false}
            render={<Link href={brand.monitorPath} />}
          >
            {brand.monitorLabel}
            <span aria-hidden="true">↗︎</span>
          </Button>
          <SheetTrigger
            render={
              <Button
                variant="unstyled"
                className="menu-toggle"
                aria-label="Open menu"
              />
            }
          >
            <span />
            <span />
          </SheetTrigger>
        </div>
      </header>
      <SheetContent className="mobile-menu" showCloseButton={false}>
        <div className="menu-inner">
          <div className="menu-top">
            <SheetTitle className="wordmark">
              <KanjiMark className="wordmark-kanji" />
              <span>{brand.name}</span>
            </SheetTitle>
            <SheetClose
              render={<Button variant="unstyled" aria-label="Close menu" />}
            >
              ×
            </SheetClose>
          </div>
          <nav aria-label="Mobile navigation">
            {[...nav, { label: "Live monitor", href: "/monitor" }].map(
              (n, i) => (
                <Link href={n.href} key={n.href} onClick={() => setOpen(false)}>
                  <small>0{i + 1}</small>
                  {n.label}
                  <span aria-hidden="true">↗︎</span>
                </Link>
              ),
            )}
          </nav>
          <Button
            nativeButton={false}
            render={<Link href={brand.monitorPath} />}
            onClick={() => setOpen(false)}
          >
            {brand.monitorLabel}
            <span aria-hidden="true">↗︎</span>
          </Button>
          <SheetDescription className="micro">
            {brand.location}
          </SheetDescription>
        </div>
      </SheetContent>
    </Sheet>
  );
}
