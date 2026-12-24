"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { contact, milestones, skills, thresholds } from "@/lib/portfolio-data";
import { Arrow, Cross } from "./ui";

export function SkillsConsole() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const skill = skills[active];
  const keyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight")
      next = (index + 1) % skills.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = (index - 1 + skills.length) % skills.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = skills.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };
  return (
    <div className="skills-console">
      <div
        className="skills-tabs"
        role="tablist"
        aria-label="Technical expertise"
        aria-orientation="vertical"
      >
        {skills.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            id={`tab-${item.id}`}
            role="tab"
            aria-selected={active === index}
            aria-controls="skills-panel"
            tabIndex={active === index ? 0 : -1}
            className={active === index ? "is-active" : ""}
            onClick={() => setActive(index)}
            onKeyDown={(event) => keyDown(event, index)}
          >
            <span>{item.number}</span>
            <div>
              <strong>{item.name}</strong>
              <small>{item.short}</small>
            </div>
            <Arrow />
          </button>
        ))}
      </div>
      <div
        className="skills-panel"
        id="skills-panel"
        role="tabpanel"
        aria-labelledby={`tab-${skill.id}`}
        tabIndex={0}
      >
        <div className="skills-panel__top">
          <span>
            <Cross /> SYSTEM / 0{active + 1}
          </span>
          <span>
            CONNECTED <i />
          </span>
        </div>
        <div className="skills-panel__body" key={skill.id}>
          <h3>
            {skill.name}
            <span>.</span>
          </h3>
          <p>{skill.description}</p>
          <div className="skill-tools">
            {skill.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
          <div className="skill-layers">
            {skill.layers.map((layer, index) => (
              <div key={layer}>
                <span>0{index + 1}</span>
                {layer}
                <i />
              </div>
            ))}
          </div>
        </div>
        <div className="skills-panel__bottom">
          <span>OUTPUT / {skill.output}</span>
          <Arrow />
        </div>
      </div>
    </div>
  );
}

export function Timeline() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="timeline">
      {milestones.map((item, index) => (
        <div
          key={item.title}
          className={`timeline-item${open === index ? " is-open" : ""}`}
        >
          <button
            type="button"
            aria-expanded={open === index}
            aria-controls={`milestone-${index}`}
            onClick={() => setOpen(open === index ? null : index)}
          >
            <span className="timeline-year">{item.year}</span>
            <span className="timeline-title">
              <strong>{item.title}</strong>
              <small>{item.subtitle}</small>
            </span>
            <span className="timeline-toggle">
              {open === index ? "−" : "+"}
            </span>
          </button>
          <div
            id={`milestone-${index}`}
            className="timeline-detail"
            hidden={open !== index}
          >
            <p>{item.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function EmailCopy() {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copy = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
        copied = true;
      }
    } catch {
      /* Try the local fallback below when clipboard permission is unavailable. */
    }
    if (!copied) {
      const input = document.createElement("textarea");
      input.value = contact.email;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      input.remove();
    }
    setStatus(copied ? "COPIED!" : "SELECT THE ADDRESS TO COPY");
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(""), 3000);
  };
  return (
    <button
      type="button"
      className="copy-email"
      onClick={copy}
      aria-label="Copy email address"
    >
      <span aria-live="polite">{status || "COPY EMAIL"}</span>
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <rect
          x="6"
          y="6"
          width="10"
          height="11"
          rx="1"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path d="M13 6V3H3v11h3" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </button>
  );
}

export function ScreenshotGallery({
  items,
  label = "Product screenshots",
}: {
  items: {
    title: string;
    caption: string;
    src: string;
    alt: string;
    width?: number;
    height?: number;
    portrait?: boolean;
    fullSize?: boolean;
  }[];
  label?: string;
}) {
  const [active, setActive] = useState(0);
  const selected = items[active];
  return (
    <div className="screenshot-gallery">
      <div className="gallery-tabs" role="tablist" aria-label={label}>
        {items.map((item, index) => (
          <button
            key={item.title}
            type="button"
            role="tab"
            id={`gallery-tab-${index}`}
            aria-selected={active === index}
            aria-controls="gallery-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => {
              let next = index;
              if (event.key === "ArrowRight") next = (index + 1) % items.length;
              else if (event.key === "ArrowLeft")
                next = (index - 1 + items.length) % items.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = items.length - 1;
              else return;
              event.preventDefault();
              setActive(next);
              (
                event.currentTarget.parentElement?.children[
                  next
                ] as HTMLButtonElement
              )?.focus();
            }}
          >
            <span>0{index + 1}</span>
            {item.title}
          </button>
        ))}
      </div>
      <div
        id="gallery-panel"
        role="tabpanel"
        aria-labelledby={`gallery-tab-${active}`}
        tabIndex={0}
      >
        <div
          className={`gallery-image${selected.portrait ? " gallery-image--portrait" : ""}`}
        >
          <Image
            key={selected.src}
            src={selected.src}
            alt={selected.alt}
            width={selected.width ?? 1400}
            height={selected.height ?? 710}
            sizes="(max-width: 800px) 95vw, 1150px"
          />
        </div>
        <div className="gallery-caption">
          <span>
            0{active + 1} / {selected.title}
          </span>
          <p>{selected.caption}</p>
          {selected.fullSize ? (
            <a href={selected.src} target="_blank" rel="noreferrer">
              OPEN FULL FIGURE <Arrow />
            </a>
          ) : (
            <span>
              {active + 1} OF {items.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function ThresholdExplorer() {
  const [selected, setSelected] = useState(2);
  const item = thresholds[selected];
  return (
    <div className="threshold-explorer">
      <div className="threshold-explorer__top">
        <span>
          <Cross /> THRESHOLD EXPLORER
        </span>
        <span>REPORTED PAPER RESULTS</span>
      </div>
      <div
        className="threshold-options"
        role="group"
        aria-label="Select a decision threshold"
      >
        {thresholds.map((threshold, index) => (
          <button
            key={threshold.threshold}
            type="button"
            aria-pressed={selected === index}
            className={selected === index ? "is-selected" : ""}
            onClick={() => setSelected(index)}
          >
            <span>THRESHOLD</span>
            <strong>{threshold.threshold}</strong>
            {index === 2 && <small>SELECTED</small>}
          </button>
        ))}
      </div>
      <div className="threshold-results" aria-live="polite">
        <div>
          <span>PRECISION</span>
          <strong>{item.precision.toFixed(2)}</strong>
          <i style={{ width: `${item.precision * 100}%` }} />
        </div>
        <div>
          <span>FRAUD RECALL</span>
          <strong>{item.recall.toFixed(2)}</strong>
          <i style={{ width: `${item.recall * 100}%` }} />
        </div>
      </div>
      <p>
        {selected === 2
          ? "0.15 balances stronger fraud recall with precision above the paper’s 0.80 business constraint."
          : selected === 3
            ? "A lower threshold improves recall, but precision falls below the paper’s 0.80 constraint."
            : "A higher threshold improves precision but misses more fraud cases than the selected operating point."}
      </p>
    </div>
  );
}
