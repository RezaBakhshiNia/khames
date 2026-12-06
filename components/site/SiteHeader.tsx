"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/site";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="site-header">
      <div className="site-header-in">
        <Link href="/" className="brand-lockup" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-text">
            <b>{SITE.shortName}</b>
            <small>اعتکاف ۱۴۰۵</small>
          </span>
        </Link>

        <nav id="site-nav" className={`site-nav ${open ? "open" : ""}`} aria-label="منوی اصلی">
          {SITE.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${path === item.href ? "active" : ""} ${item.href === "/register" ? "nav-cta" : ""}`.trim()}
              onClick={() => setOpen(false)}
              aria-current={path === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
