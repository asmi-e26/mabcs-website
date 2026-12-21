"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { images } from "@/data/images";
import { services } from "@/data/services";
import { navLinks } from "@/data/site";
import { cn } from "@/lib/cn";

export default function Header() {
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false); // mobile menu
  const [dd, setDd] = useState(false); // services dropdown (desktop)
  const close = () => setOpen(false);
  const closeDd = () => setDd(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close everything whenever the page changes
  useEffect(() => {
    setOpen(false);
    setDd(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/services/") {
      return pathname.startsWith(href) || services.some((s) => pathname.startsWith(s.href));
    }
    return pathname.startsWith(href);
  };

  return (
    <header id="top" className={cn((solid || open) && "solid")}>
      <div className="wrap nav">
        <Link href="/" className="brand" aria-label="MABCS home" onClick={close}>
          <img src={images.logo} alt="MABCS logo" />
        </Link>

        <nav className="links" aria-label="Primary">
          {navLinks.map((l) =>
            l.dropdown ? (
              <div
                className={cn("has-dd", dd && "open")}
                key={l.href}
                onMouseEnter={() => setDd(true)}
                onMouseLeave={closeDd}
                onFocus={() => setDd(true)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) closeDd();
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") closeDd();
                }}
              >
                <Link
                  href={l.href}
                  className={cn(isActive(l.href) && "on")}
                  aria-haspopup="true"
                  aria-expanded={dd}
                  onClick={closeDd}
                >
                  {l.label}
                  <ChevronDown />
                </Link>
                <div className="dd">
                  {services.map((s) => (
                    <Link key={s.slug} href={s.href} onClick={closeDd}>
                      {s.cardTitle}
                    </Link>
                  ))}
                  <Link href="/services/" className="dd-all" onClick={closeDd}>
                    All services
                    <ArrowRight />
                  </Link>
                </div>
              </div>
            ) : (
              <Link key={l.href} href={l.href} className={cn(isActive(l.href) && "on")}>
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="nav-actions">
          <Link href="/contact-us/#contact" className="btn btn-primary">
            Get a quote
          </Link>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <nav className={cn("mobile-menu", open && "open")} aria-label="Mobile">
        {navLinks.map((l) => (
          <div key={l.href}>
            <Link href={l.href} className={cn(isActive(l.href) && "on")} onClick={close}>
              {l.label}
            </Link>
            {l.dropdown && (
              <div className="m-sub">
                {services.map((s) => (
                  <Link key={s.slug} href={s.href} onClick={close}>
                    {s.cardTitle}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
        <Link href="/contact-us/#contact" className="btn btn-primary" onClick={close}>
          Get a quote
        </Link>
      </nav>
    </header>
  );
}