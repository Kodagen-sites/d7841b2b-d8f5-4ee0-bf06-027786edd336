"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-paper/85 backdrop-blur-md hairline-b" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 md:px-8">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tightest text-contrast"
          aria-label={`${siteConfig.brandName} home`}
        >
          {siteConfig.brandName}
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm text-ink/70 transition-colors hover:text-contrast"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={siteConfig.cta.href}
            className="hidden rounded-full bg-contrast px-5 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-85 md:inline-flex"
          >
            {siteConfig.cta.label}
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-contrast md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-hairline bg-paper/95 backdrop-blur-md md:hidden">
          <ul className="mx-auto flex max-w-content flex-col gap-1 px-5 py-4">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-base text-ink/80"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={siteConfig.cta.href}
                onClick={() => setOpen(false)}
                className="inline-flex rounded-full bg-contrast px-5 py-2.5 text-sm font-medium text-paper"
              >
                {siteConfig.cta.label}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
