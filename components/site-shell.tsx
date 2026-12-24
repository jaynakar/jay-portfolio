"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact, navigation } from "@/lib/portfolio-data";
import { Arrow, Cross } from "./ui";

export function Wordmark({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      className={`wordmark${footer ? " wordmark--footer" : ""}`}
      aria-label="Jay Nakar, home"
    >
      jn<span>.</span>
    </Link>
  );
}

export function SiteHeader({ caseStudy = false }: { caseStudy?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((item): item is HTMLElement => Boolean(item));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(
        menuRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? [],
      );
    focusables()[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (event.key === "Tab") {
        const items = focusables();
        if (event.shiftKey && document.activeElement === items[0]) {
          event.preventDefault();
          toggleRef.current?.focus();
        } else if (
          event.shiftKey &&
          document.activeElement === toggleRef.current
        ) {
          event.preventDefault();
          items[items.length - 1]?.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === toggleRef.current
        ) {
          event.preventDefault();
          items[0]?.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === items[items.length - 1]
        ) {
          event.preventDefault();
          toggleRef.current?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <div className="header-brand">
            <Wordmark />
            <span className="header-brand__name">
              JAY NAKAR<span>DEVELOPER & CREATIVE THINKER</span>
            </span>
          </div>
          {caseStudy ? (
            <Link href="/#projects" className="case-back">
              <Arrow direction="left" /> <span>Back to selected work</span>
            </Link>
          ) : (
            <nav className="desktop-nav" aria-label="Main navigation">
              {navigation.map((item, index) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={active === item.id ? "is-active" : ""}
                >
                  <span>0{index + 1}</span>
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
          <a
            href={caseStudy ? "/#contact" : "#contact"}
            className="header-contact"
          >
            LET’S TALK <Arrow />
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <Cross className="menu-close" />
            ) : (
              <>
                <span />
                <span />
              </>
            )}
          </button>
        </div>
        {open && (
          <div ref={menuRef} id="mobile-navigation" className="mobile-menu">
            <div className="mobile-menu__label">EXPLORE / JAY NAKAR</div>
            <nav aria-label="Mobile navigation">
              {navigation.map((item, index) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  <span>0{index + 1}</span>
                  {item.label}
                  <Arrow />
                </Link>
              ))}
            </nav>
            <a className="mobile-menu__email" href={`mailto:${contact.email}`}>
              {contact.email}
              <Arrow />
            </a>
          </div>
        )}
      </header>
    </>
  );
}

export function ProgressBar() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current)
        ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={ref} className="reading-progress" aria-hidden="true" />;
}

export function ContextCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (
      !window.matchMedia(
        "(pointer: fine) and (prefers-reduced-motion: no-preference)",
      ).matches
    )
      return;
    const node = ref.current;
    if (!node) return;
    let frame = 0;
    let active = false;
    let x = 0,
      y = 0,
      currentX = 0,
      currentY = 0;
    const move = () => {
      currentX += (x - currentX) * 0.24;
      currentY += (y - currentY) * 0.24;
      node.style.transform = `translate3d(${currentX}px,${currentY}px,0)`;
      if (active && Math.abs(x - currentX) + Math.abs(y - currentY) > 0.2)
        frame = requestAnimationFrame(move);
      else frame = 0;
    };
    const pointer = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>("[data-cursor]")
          : null;
      if (target) {
        const label = target.dataset.cursor ?? "VIEW";
        if (node.textContent !== label) node.textContent = label;
        if (!active) {
          active = true;
          currentX = x;
          currentY = y;
          node.classList.add("is-active");
        }
        if (!frame) frame = requestAnimationFrame(move);
      } else if (active) {
        active = false;
        node.classList.remove("is-active");
      }
    };
    const leave = () => {
      active = false;
      node.classList.remove("is-active");
    };
    window.addEventListener("pointermove", pointer, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      window.removeEventListener("pointermove", pointer);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={ref} className="context-cursor" aria-hidden="true">
      VIEW ↗
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Wordmark footer />
        <p>
          © {new Date().getFullYear()} JAY NAKAR
          <span>BUILT WITH INTENT. ALWAYS IN PROGRESS.</span>
        </p>
        <a href="#top">
          BACK TO TOP <Arrow direction="up" />
        </a>
      </div>
    </footer>
  );
}
