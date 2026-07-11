"use client";

import { animate, motion, useInView, useScroll, useSpring } from "framer-motion";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  ContactRound,
  Database,
  GitBranch,
  Layers3,
  Mail,
  Menu,
  Network,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";

const navItems = ["About", "Skills", "Projects", "Achievements", "Contact"];

const skills = [
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description: "Building intelligent systems that learn from complex, real-world data.",
    tools: ["Python", "TensorFlow", "Scikit-learn", "XGBoost"],
  },
  {
    icon: Layers3,
    title: "Full-Stack Engineering",
    description: "Crafting fast, resilient products from interface to infrastructure.",
    tools: ["React", "Next.js", "Node.js", "Express"],
  },
  {
    icon: Database,
    title: "Data & Cloud",
    description: "Designing reliable data layers and scalable cloud-native systems.",
    tools: ["MongoDB", "PostgreSQL", "Docker", "AWS"],
  },
];

const projects = [
  {
    number: "01",
    label: "Machine Learning • FinTech",
    title: "Hybrid Fraud Detection Framework",
    description:
      "An adaptive fraud detection pipeline combining unsupervised autoencoder anomaly scores with XGBoost classification for robust, high-precision transaction monitoring.",
    metrics: [
      ["0.97", "ROC-AUC"],
      ["86%", "Fraud Recall"],
      ["81%", "Precision"],
      ["284K+", "Transactions"],
      ["0.17%", "Fraud Ratio"],
      ["0.15", "Threshold"],
    ],
    tech: ["Python", "Autoencoder", "XGBoost", "SHAP", "Pandas"],
    visual: "fraud",
    href: "/projects/hybrid-fraud-detection",
  },

  {
    number: "02",
    label: "Full-Stack • Marketplace",
    title: "Casa di Arté",
    description:
      "A premium artisan commerce platform with storefront creation, marketplace discovery, cart and checkout flows, seller dashboards, and admin management.",
    metrics: [
      ["Multi-role", "Commerce System"],
      ["End-to-end", "Product Flow"],
    ],
    tech: ["React", "Node.js", "MongoDB", "Express"],
    visual: "casa",
    href: "/projects/casa-di-arte",
  },

  {
    number: "03",
    label: "Full-Stack • Learning Platform",
    title: "MERN Skill Sharing Platform",
    description:
      "A collaborative platform where people exchange knowledge through intelligent discovery, real-time messaging, rich user profiles, and peer-led learning experiences.",
    metrics: [
      ["Real-time", "Collaboration"],
      ["End-to-end", "Platform Build"],
    ],
    tech: ["MongoDB", "Express", "React", "Node.js"],
    visual: "network",
  },

  {
    number: "04",
    label: "AI • Natural Language Processing",
    title: "IBM Watson Sentiment Analysis",
    description:
      "A production-minded NLP experience that transforms unstructured customer feedback into clear sentiment insights and actionable intelligence.",
    metrics: [
      ["3-way", "Sentiment Class"],
      ["Live", "Text Analysis"],
    ],
    tech: ["IBM Watson", "NLP", "Python", "REST API"],
    visual: "sentiment",
  },
];

const achievements = [
  {
    year: "2025",
    title: "Ericsson Edge Academia — Top 500 Selection",
    detail:
      "Selected among top 500 pre-final year students across India, Southeast Asia, and Oceania for Ericsson’s Edge Academia program focused on 5G, Cloud, and AI technologies.",
  },
  {
    year: "2025",
    title: "Advanced AI/ML Engineering",
    detail:
      "Designed hybrid machine learning systems combining deep anomaly detection with supervised classification.",
  },
  {
    year: "2024",
    title: "IBM Watson AI Practitioner",
    detail:
      "Built and deployed NLP workflows using Watson Natural Language Understanding and cloud APIs.",
  },
  {
    year: "2024",
    title: "Full-Stack Product Builder",
    detail:
      "Shipped complete MERN applications with authentication, real-time features, and scalable data models.",
  },
  {
    year: "2023",
    title: "The journey begins",
    detail:
      "Started turning curiosity for software and intelligent systems into focused, practical engineering.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label="Jay Nakar, home">
      <span className="relative grid size-9 place-items-center overflow-hidden rounded-xl border border-white/15 bg-white/[0.06]">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(166,255,196,.3),transparent_60%)]" />
        <span className="relative font-mono text-xs font-semibold tracking-[-0.08em] text-white">
          JN
        </span>
      </span>
      <span className="hidden text-sm font-medium tracking-tight text-white sm:block">
        Jay Nakar
      </span>
    </a>
  );
}

function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav className="glass-nav mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl px-4 sm:px-5">
        <Logo />
        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[13px] text-white/55 transition-colors hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href="mailto:hello@jaynakar.dev"
          className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-4 py-2.5 text-xs font-medium text-white transition hover:border-emerald-300/30 hover:bg-white/10 sm:flex"
        >
          Let&apos;s talk
          <ArrowUpRight className="size-3.5" />
        </a>
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen(!open)}
          className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.05] md:hidden"
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </nav>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-nav mx-auto mt-2 grid max-w-6xl rounded-2xl p-3 md:hidden"
        >
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-sm text-white/65 hover:bg-white/[0.06] hover:text-white"
            >
              {item}
            </a>
          ))}
        </motion.div>
      )}
    </header>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div {...fadeUp} className="mb-12 max-w-2xl md:mb-16">
      <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300/80">
        <span className="h-px w-7 bg-emerald-300/60" />
        {eyebrow}
      </div>
      <h2 className="text-balance text-4xl font-medium tracking-[-0.045em] text-white sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-xl text-base leading-7 text-white/45">{description}</p>
      )}
    </motion.div>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto aspect-square w-full max-w-[460px]"
    >
      <div className="absolute inset-[8%] rounded-full border border-white/[0.07]" />
      <div className="absolute inset-[17%] rounded-full border border-dashed border-emerald-200/[0.12] animate-[spin_32s_linear_infinite]" />
      <div className="absolute inset-[28%] rounded-full border border-white/[0.08]" />
      <div className="hero-orb absolute inset-[31%] rounded-full" />
      <div className="absolute inset-[40%] rounded-full bg-[#07110d] shadow-[inset_0_0_20px_rgba(255,255,255,.06)]" />
      <div className="absolute left-[13%] top-[27%] size-2 rounded-full bg-emerald-300 shadow-[0_0_16px_4px_rgba(110,231,183,.45)]" />
      <div className="absolute bottom-[20%] right-[19%] size-1.5 rounded-full bg-indigo-300 shadow-[0_0_14px_3px_rgba(165,180,252,.4)]" />
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="glass-card absolute right-[2%] top-[21%] rounded-xl px-3 py-2 font-mono text-[9px] text-white/55"
      >
        model.accuracy
        <span className="ml-3 text-emerald-300">99.2%</span>
      </motion.div>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="glass-card absolute bottom-[17%] left-[3%] rounded-xl px-3 py-2 font-mono text-[9px] text-white/55"
      >
        system.status
        <span className="ml-3 text-emerald-300">ONLINE</span>
      </motion.div>
      <div className="absolute inset-0 animate-[spin_20s_linear_infinite]">
        <span className="absolute left-1/2 top-[8%] h-5 w-px bg-gradient-to-b from-transparent to-emerald-300/70" />
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8"
    >
      <div className="ambient-grid absolute inset-0" />
      <div className="hero-glow absolute left-[8%] top-[20%] size-[38rem] rounded-full" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050706] to-transparent" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.12fr_.88fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 text-[11px] font-medium text-emerald-100/75"
          >
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-70" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-300" />
            </span>
            Available for ambitious projects
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-white/35"
          >
            Full-Stack Developer · AI/ML Engineer
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl text-[clamp(3.5rem,9vw,7.8rem)] font-medium leading-[0.84] tracking-[-0.075em] text-white"
          >
            Building
            <br />
            <span className="text-gradient">what’s next.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.26 }}
            className="mt-8 max-w-xl text-base leading-7 text-white/45 sm:text-lg sm:leading-8"
          >
            I&apos;m <span className="text-white/80">Jay Nakar</span> — turning complex
            ideas into intelligent products through thoughtful engineering, clean
            systems, and machine learning.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#projects" className="primary-button group">
              Explore my work
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a href="#about" className="secondary-button">
              More about me
            </a>
          </motion.div>
        </div>
        <HeroVisual />
      </div>
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-white/25 md:flex">
        Scroll to discover
        <span className="h-px w-12 bg-white/15" />
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeading eyebrow="01 / About" title="Building at the edge of possibility." />
      <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <motion.div {...fadeUp} className="space-y-6 text-lg leading-8 text-white/50">
          <p>
            I build intelligent systems designed to feel fast, seamless, and quietly powerful.
          </p>

          <p>
            My work lives at the intersection of <span className="text-white/90">software engineering</span>,
            data, and applied AI — shaping complex ideas into products that feel intuitive,
            scalable, and deeply considered.
          </p>

          <p>
            From architecture to interface detail, I care about technology that not only performs
            exceptionally, but leaves a lasting experience.
          </p> 
        </motion.div>
        <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.12 }}>
          <div className="glass-card grid grid-cols-2 overflow-hidden rounded-3xl">
            {[
              ["03+", "Flagship projects"],
              ["02", "Core expertise"],
              ["∞", "Curiosity"],
              ["100%", "Craft ownership"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={`p-6 sm:p-8 ${
                  index % 2 === 0 ? "border-r border-white/[0.07]" : ""
                } ${index < 2 ? "border-b border-white/[0.07]" : ""}`}
              >
                <div className="text-3xl font-medium tracking-tight text-white">{value}</div>
                <div className="mt-2 text-xs leading-5 text-white/35">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-shell">
      <SectionHeading
        eyebrow="02 / Expertise"
        title="Tools are temporary. Craft is enduring."
        description="A cross-functional toolkit for taking intelligent products from first principle to production."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {skills.map((skill, index) => (
          <motion.article
            key={skill.title}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: index * 0.1 }}
            className="glass-card skill-card group rounded-3xl p-6 sm:p-8"
          >
            <div className="mb-12 grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-emerald-200 transition-colors group-hover:border-emerald-300/25 group-hover:bg-emerald-300/[0.08]">
              <skill.icon className="size-5" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-medium tracking-tight text-white">{skill.title}</h3>
            <p className="mt-3 min-h-14 text-sm leading-6 text-white/40">
              {skill.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {skill.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-white/[0.07] bg-black/20 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white/35"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function AnimatedMetric({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const target = Number.parseFloat(value.replace(/[^\d.]/g, ""));
  const decimals = value.includes(".") ? value.split(".")[1].replace(/\D/g, "").length : 0;
  const suffix = value.replace(/[\d.]/g, "");
  const [display, setDisplay] = useState(
    `${(0).toFixed(decimals)}${suffix}`,
  );

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, target, {
      duration: 1.25,
      delay: 0.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(`${latest.toFixed(decimals)}${suffix}`);
      },
    });

    return () => controls.stop();
  }, [decimals, isInView, suffix, target]);

  return <span ref={ref}>{display}</span>;
}

function FraudDashboard({ metrics }: { metrics: string[][] }) {
  return (
    <div className="project-visual relative flex h-full min-h-[420px] flex-col overflow-hidden p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-emerald-300/[0.06] blur-3xl" />
      <div className="relative flex items-center justify-between border-b border-white/[0.07] pb-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl border border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-200">
            <ShieldCheck className="size-4" strokeWidth={1.5} />
          </span>
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
              Model performance
            </p>
            <p className="mt-1 text-xs font-medium text-white/70">Hybrid fraud engine</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.05] px-2.5 py-1.5 font-mono text-[8px] text-emerald-200/75">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-70" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-300" />
          </span>
          VALIDATED
        </div>
      </div>

      <div className="relative mt-4 grid grid-cols-2 gap-2.5">
        {metrics.map(([value, label], index) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
            className={`fraud-metric-card group/metric relative overflow-hidden rounded-2xl p-3.5 sm:p-4 ${
              index === 0 || index === 3 ? "fraud-metric-card--accent" : ""
            }`}
          >
            <span className="absolute right-3 top-3 size-1 rounded-full bg-white/20 transition group-hover/metric:bg-emerald-200 group-hover/metric:shadow-[0_0_10px_rgba(167,243,208,.8)]" />
            <div className="font-mono text-[9px] uppercase tracking-[0.13em] text-white/27">
              {label}
            </div>
            <div className="mt-3 text-2xl font-medium tracking-[-0.045em] text-white sm:text-[1.7rem]">
              <AnimatedMetric value={value} />
            </div>
            <div className="mt-3 h-px overflow-hidden bg-white/[0.05]">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.25 + index * 0.05 }}
                className="h-full origin-left bg-gradient-to-r from-emerald-300/70 to-transparent"
              />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="relative mt-auto pt-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-black/20 px-3 py-3">
          <Activity className="size-3.5 shrink-0 text-emerald-200/70" />
          <div className="flex flex-1 items-center justify-between gap-2 font-mono text-[7px] uppercase tracking-[0.12em] text-white/28 sm:text-[8px]">
            <span>Autoencoder</span>
            <span className="h-px flex-1 bg-gradient-to-r from-emerald-300/40 to-white/10" />
            <span className="text-emerald-200/65">τ 0.15</span>
            <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-indigo-300/35" />
            <span>XGBoost</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const fraudWorkflow = [
  { label: "Transaction Data", icon: Database },
  { label: "Autoencoder", icon: BrainCircuit },
  { label: "Reconstruction Error", icon: Activity },
  { label: "Hybrid Feature Space", icon: Layers3 },
  { label: "XGBoost", icon: Network },
  { label: "SHAP Explainability", icon: Sparkles, accent: true },
  { label: "Fraud Prediction", icon: ShieldCheck },
];

function FraudWorkflow() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fraud-workflow relative overflow-hidden rounded-[1.4rem] border border-white/[0.06] p-5 sm:p-6"
      aria-label="Explainable AI fraud detection workflow"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-indigo-300/35 to-transparent" />
      <div className="relative mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/28">
            Decision intelligence pipeline
          </p>
          <p className="mt-1.5 text-xs font-medium text-white/65">
            From raw signal to an interpretable prediction
          </p>
        </div>
        <div className="explainable-badge inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-indigo-100/85">
          <Sparkles className="size-3" />
          Explainable AI
        </div>
      </div>

      <div className="relative flex flex-col md:flex-row md:items-stretch">
        {fraudWorkflow.map((step, index) => (
          <div
            key={step.label}
            className="flex min-w-0 flex-1 flex-col md:flex-row md:items-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: 0.12 + index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`workflow-node group/workflow relative flex min-h-[68px] items-center gap-3 rounded-xl px-3 py-3 md:min-h-[92px] md:flex-1 md:flex-col md:justify-center md:gap-2 md:px-2 md:text-center ${
                step.accent ? "workflow-node--accent" : ""
              }`}
            >
              <span
                className={`grid size-8 shrink-0 place-items-center rounded-lg border transition-colors ${
                  step.accent
                    ? "border-indigo-300/25 bg-indigo-300/[0.09] text-indigo-200"
                    : "border-white/[0.08] bg-white/[0.035] text-white/35 group-hover/workflow:border-emerald-300/20 group-hover/workflow:text-emerald-200/75"
                }`}
              >
                <step.icon className="size-3.5" strokeWidth={1.5} />
              </span>
              <span
                className={`text-[10px] leading-4 ${
                  step.accent ? "text-indigo-100/80" : "text-white/45"
                }`}
              >
                {step.label}
              </span>
            </motion.div>
            {index < fraudWorkflow.length - 1 && (
              <div className="workflow-connector relative h-6 shrink-0 md:h-px md:w-5">
                <span className="workflow-flow absolute" />
              </div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function ProjectVisual({ type, metrics }: { type: string; metrics: string[][] }) {
  if (type === "fraud") {
    return <FraudDashboard metrics={metrics} />;
  }

  if (type === "casa") {
    return (
      <div className="project-visual relative min-h-[280px] overflow-hidden p-4 sm:p-5">
        <div className="pointer-events-none absolute -right-20 -top-20 size-56 rounded-full bg-emerald-300/[0.08] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-8 size-48 rounded-full bg-indigo-300/[0.07] blur-3xl" />
        <div className="relative h-full min-h-[248px] overflow-hidden rounded-[1.1rem] border border-white/[0.08] bg-black/35 shadow-2xl shadow-black/30">
          <Image
            src="/projects/casa-di-arte/hero.png"
            alt="Casa di Arté artisan marketplace interface"
            width={1920}
            height={1080}
            className="h-full w-full object-cover"
            sizes="(min-width: 1024px) 38rem, 100vw"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] text-white/45">Marketplace experience</span>
              <span className="font-mono text-[9px] text-emerald-200/80">CASE STUDY</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "network") {
    return (
      <div className="project-visual relative grid min-h-[280px] place-items-center overflow-hidden">
        <Network className="size-32 text-indigo-200/10" strokeWidth={0.7} />
        {[
          "left-[23%] top-[30%]",
          "right-[22%] top-[25%]",
          "left-[28%] bottom-[24%]",
          "right-[26%] bottom-[29%]",
          "left-1/2 top-1/2",
        ].map((position, index) => (
          <motion.span
            key={position}
            animate={{ scale: [1, 1.3, 1], opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 3, delay: index * 0.4, repeat: Infinity }}
            className={`absolute ${position} size-3 rounded-full border border-indigo-200/40 bg-indigo-300/30 shadow-[0_0_16px_rgba(165,180,252,.25)]`}
          />
        ))}
        <div className="glass-card absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-xl px-4 py-3">
          <span className="text-[10px] text-white/35">Active knowledge exchange</span>
          <span className="font-mono text-[9px] text-indigo-200/80">CONNECTED</span>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual relative flex min-h-[280px] flex-col justify-center overflow-hidden p-8">
      <div className="mb-6 flex items-center gap-3">
        <Sparkles className="size-4 text-emerald-200" />
        <span className="font-mono text-[9px] uppercase tracking-[.18em] text-white/30">
          Watson analysis
        </span>
      </div>
      {[
        ["Positive", "72%", "w-[72%]", "bg-emerald-300"],
        ["Neutral", "19%", "w-[19%]", "bg-indigo-300"],
        ["Negative", "09%", "w-[9%]", "bg-rose-300"],
      ].map(([label, value, width, color]) => (
        <div key={label} className="mb-5">
          <div className="mb-2 flex justify-between text-[10px] text-white/40">
            <span>{label}</span>
            <span className="font-mono">{value}</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-white/[0.05]">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className={`h-full rounded-full ${color}`}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-shell">
      <SectionHeading
        eyebrow="03 / Selected Work"
        title="Ideas, engineered into impact."
        description="A selection of systems built to solve real problems with data, intelligence, and considered product thinking."
      />
      <div className="space-y-5">
        {projects.map((project) => {
          const card = (
            <motion.article
              {...fadeUp}
              className="glass-card project-card group grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.05fr_.95fr]"
            >
              <div className="flex flex-col p-6 sm:p-9 lg:p-11">
                <div className="mb-12 flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[.18em] text-emerald-200/65">
                    {project.number}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[.14em] text-white/25">
                    {project.label}
                  </span>
                </div>
                <h3 className="max-w-xl text-3xl font-medium leading-tight tracking-[-0.04em] text-white sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-5 max-w-xl text-sm leading-7 text-white/42">
                  {project.description}
                </p>
                {project.visual === "fraud" ? (
                  <div className="mt-8 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-300/10 bg-emerald-300/[0.035] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-white/30">
                      <BrainCircuit className="size-3.5 text-emerald-200/60" />
                      Autoencoder + XGBoost
                    </span>
                    <span className="inline-flex items-center gap-2 rounded-xl border border-indigo-300/15 bg-indigo-300/[0.045] px-3 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-indigo-100/55">
                      <Sparkles className="size-3.5 text-indigo-200/70" />
                      Explainable AI
                    </span>
                  </div>
                ) : (
                  <div className="mt-8 flex gap-8">
                    {project.metrics.map(([value, label]) => (
                      <div key={label}>
                        <div className="text-sm font-medium text-white/85">{value}</div>
                        <div className="mt-1 text-[10px] text-white/25">{label}</div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-10 flex flex-wrap items-center gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/[.07] px-2.5 py-1.5 font-mono text-[9px] text-white/30"
                    >
                      {tech}
                    </span>
                  ))}
                  <span className="ml-auto grid size-10 place-items-center rounded-full border border-white/10 text-white/45 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-emerald-300/30 group-hover:text-emerald-200">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </div>
              <div className="m-3 min-h-[280px] overflow-hidden rounded-[1.4rem] border border-white/[.06] bg-black/25 lg:min-h-0">
                <ProjectVisual type={project.visual} metrics={project.metrics} />
              </div>
              {project.visual === "fraud" && (
                <div className="mx-3 mb-3 lg:col-span-2">
                  <FraudWorkflow />
                </div>
              )}
            </motion.article>
          );

          if ("href" in project && project.href) {
            return (
              <Link
                key={project.title}
                href={project.href}
                aria-label={`Open ${project.title} case study`}
                className="block rounded-[2rem] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/50"
              >
                {card}
              </Link>
            );
          }

          return <Fragment key={project.title}>{card}</Fragment>;
        })}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="section-shell">
      <SectionHeading
        eyebrow="04 / Trajectory"
        title="Always learning. Always shipping."
      />
      <div className="relative ml-2 border-l border-white/[0.08] sm:ml-20">
        {achievements.map((item, index) => (
          <motion.div
            key={item.title}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: index * 0.08 }}
            className="group relative grid gap-3 pb-12 pl-8 last:pb-0 sm:grid-cols-[8rem_1fr] sm:pl-12"
          >
            <span className="absolute -left-[5px] top-2 size-[9px] rounded-full border-2 border-[#050706] bg-white/25 transition group-hover:bg-emerald-300 group-hover:shadow-[0_0_15px_rgba(110,231,183,.55)]" />
            <span className="font-mono text-xs text-emerald-200/55">{item.year}</span>
            <div className="max-w-2xl">
              <h3 className="text-xl font-medium tracking-tight text-white/90">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-white/35">{item.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section-shell pb-20">
      <motion.div
        {...fadeUp}
        className="contact-panel relative overflow-hidden rounded-[2.2rem] border border-white/[.08] px-6 py-20 text-center sm:px-12 md:py-28"
      >
        <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-200/60 to-transparent" />
        <p className="font-mono text-[10px] uppercase tracking-[.22em] text-emerald-200/60">
          Have an idea?
        </p>
        <h2 className="mx-auto mt-6 max-w-4xl text-balance text-4xl font-medium tracking-[-0.055em] text-white sm:text-6xl md:text-7xl">
          Let&apos;s build what&apos;s next.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/40">
          I&apos;m open to ambitious products, intelligent systems, and collaborations
          that push good ideas into the real world.
        </p>
        <a href="mailto:jaynakar2784@gmail.com" className="primary-button mt-9">
          Start a conversation
          <Mail className="size-4" />
        </a>
        <div className="mt-10 flex justify-center gap-3">
          {[
            [GitBranch, "GitHub", "https://github.com/jaynakar"],
            [ContactRound, "LinkedIn", "https://www.linkedin.com/in/jay-nakar-42338826a/"],
            [Mail, "Email", "mailto:jaynakar2784@gmail.com"],
          ].map(([Icon, label, href]) => {
            const SocialIcon = Icon as typeof GitBranch;
            return (
              <a
                key={label as string}
                href={href as string}
                target={(href as string).startsWith("http") ? "_blank" : undefined}
                rel={(href as string).startsWith("http") ? "noreferrer" : undefined}
                aria-label={label as string}
                className="grid size-10 place-items-center rounded-full border border-white/[.08] text-white/35 transition hover:-translate-y-1 hover:border-white/20 hover:text-white"
              >
                <SocialIcon className="size-4" />
              </a>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/[.06] px-5 py-7 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-[11px] text-white/25 sm:flex-row">
        <Logo />
        <p>Designed with intent. Engineered with curiosity.</p>
        <p>© {new Date().getFullYear()} Jay Nakar</p>
      </div>
    </footer>
  );
}

export function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <main className="min-h-screen overflow-clip">
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-emerald-300"
      />
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  );
}
