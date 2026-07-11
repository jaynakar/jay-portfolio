"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Boxes,
  CheckCircle2,
  Database,
  Layers3,
  LayoutDashboard,
  LockKeyhole,
  Palette,
  Server,
  ShoppingBag,
  Store,
  UploadCloud,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease },
};

const overview = [
  ["Role", "Full-stack product build"],
  ["Scope", "Marketplace, seller tools, checkout, admin"],
  ["Focus", "Premium commerce experience"],
];

const features = [
  {
    icon: Store,
    title: "Store Creation",
    detail: "Sellers can shape a dedicated storefront before listing their work.",
  },
  {
    icon: ShoppingBag,
    title: "Marketplace Discovery",
    detail: "Buyers can browse artisan products through a refined shopping surface.",
  },
  {
    icon: UploadCloud,
    title: "Product Uploads",
    detail: "A focused listing flow keeps product creation clear and manageable.",
  },
  {
    icon: LayoutDashboard,
    title: "Seller Dashboard",
    detail: "Creators get a command center for inventory, product activity, and store control.",
  },
  {
    icon: LockKeyhole,
    title: "Cart & Checkout",
    detail: "The buying flow connects product selection to a clean conversion path.",
  },
  {
    icon: UsersRound,
    title: "Admin Management",
    detail: "Administrative views support oversight across the marketplace ecosystem.",
  },
];

const journey = [
  ["01", "Mapped the marketplace roles", "Buyer, seller, and admin workflows were separated so each surface could stay focused."],
  ["02", "Built the commerce spine", "Store creation, listings, cart, and checkout were connected into one coherent product path."],
  ["03", "Refined the operating views", "Dashboard and admin screens were shaped around clarity, repeat use, and quick scanning."],
];

const walkthrough = [
  {
    title: "Marketplace",
    caption: "A polished first browsing surface for discovering handcrafted products.",
    src: "/projects/casa-di-arte/marketplace.png",
  },
  {
    title: "Create Store",
    caption: "A seller onboarding step that turns a creator into an active storefront.",
    src: "/projects/casa-di-arte/create-store.png",
  },
  {
    title: "Seller Dashboard",
    caption: "A compact control room for managing the business side of the shop.",
    src: "/projects/casa-di-arte/seller-dashboard.png",
  },
  {
    title: "Upload Product",
    caption: "A structured listing flow for adding new artisan products.",
    src: "/projects/casa-di-arte/upload-product.png",
  },
  {
    title: "Cart",
    caption: "A focused cart experience that keeps buyers close to checkout.",
    src: "/projects/casa-di-arte/cart.png",
  },
  {
    title: "Checkout",
    caption: "The final purchase flow, designed to feel simple and deliberate.",
    src: "/projects/casa-di-arte/checkout.png",
  },
];

const stack = [
  [Palette, "Frontend", "React interface patterns, responsive layouts, and product-focused screens."],
  [Server, "Backend", "API routes and server logic for marketplace actions and role-aware flows."],
  [Database, "Data Layer", "Structured product, store, user, cart, and administrative data models."],
  [Layers3, "System Design", "A modular architecture that keeps buyer, seller, and admin areas distinct."],
];

function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease }}
        className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300/80"
      >
        <span className="h-px w-7 bg-emerald-300/60" />
        {eyebrow}
      </motion.div>
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.06, ease }}
        className="text-balance text-4xl font-medium tracking-[-0.045em] text-white sm:text-5xl md:text-6xl"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.12, ease }}
          className="mt-5 max-w-2xl text-base leading-7 text-white/45"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}

function ScreenshotFrame({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-[1.4rem] border border-white/[0.08] bg-black/35 shadow-2xl shadow-black/30">
      <Image
        src={src}
        alt={alt}
        width={1920}
        height={1080}
        priority={priority}
        className="h-auto w-full object-cover"
        sizes="(min-width: 1024px) 68rem, 100vw"
      />
    </div>
  );
}

export default function CasaDiArtePage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#050706] text-white">
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-emerald-300"
      />

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <nav className="glass-nav mx-auto flex h-16 max-w-6xl items-center justify-between rounded-2xl px-4 sm:px-5">
          <Link href="/#projects" className="group flex items-center gap-3 text-sm text-white/65 transition hover:text-white">
            <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.05]">
              <ArrowLeft className="size-4" />
            </span>
            <span className="hidden sm:inline">Back to Portfolio</span>
          </Link>
          <Link
            href="/"
            className="font-mono text-[10px] uppercase tracking-[0.24em] text-emerald-200/70"
          >
            Jay Nakar
          </Link>
        </nav>
      </header>

      <section className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32 sm:px-8">
        <div className="ambient-grid absolute inset-0" />
        <div className="hero-glow absolute left-[5%] top-[12%] size-[36rem] rounded-full" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050706] to-transparent" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="mb-5 font-mono text-xs uppercase tracking-[0.24em] text-emerald-200/55"
            >
              Full-Stack Commerce Case Study
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease }}
              className="max-w-4xl text-[clamp(3.25rem,9vw,7.4rem)] font-medium leading-[0.86] tracking-[-0.075em] text-white"
            >
              Casa
              <br />
              <span className="text-gradient">di Arté.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease }}
              className="mt-8 max-w-xl text-base leading-7 text-white/45 sm:text-lg sm:leading-8"
            >
              A premium marketplace for artisan commerce, designed around store creation,
              curated discovery, seller operations, checkout, and admin control.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a href="#overview" className="primary-button group">
                Explore the case study
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href="#walkthrough" className="secondary-button">
                View product flow
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease }}
            className="glass-card relative overflow-hidden rounded-[2rem] p-3"
          >
            <ScreenshotFrame
              src="/projects/casa-di-arte/hero.png"
              alt="Casa di Arté homepage interface"
              priority
            />
          </motion.div>
        </div>
      </section>

      <section id="overview" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="01 / Overview"
          title="A commerce system for makers, buyers, and operators."
          description="Casa di Arté brings the main marketplace roles into one product: buyers discover craft, sellers manage stores, and admins keep the platform organized."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {overview.map(([label, value], index) => (
            <motion.div
              key={label}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.08 }}
              className="glass-card rounded-3xl p-6 sm:p-7"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-200/55">
                {label}
              </div>
              <div className="mt-4 text-xl font-medium leading-snug tracking-[-0.03em] text-white/90">
                {value}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="problem" className="section-shell border-t border-white/[0.06]">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionIntro
              eyebrow="02 / The Problem"
              title="Artisan commerce often feels fragmented."
              description="A marketplace has to serve buyers, sellers, and administrators at the same time. If those flows are treated as separate fragments, the product starts feeling stitched together instead of intentional."
            />
          </div>
          <motion.div {...fadeUp} className="glass-card rounded-[2rem] p-6 sm:p-8">
            <div className="grid gap-4">
              {[
                "Sellers need a clear path from account to active storefront.",
                "Buyers need trust, clarity, and a low-friction shopping flow.",
                "Admins need enough visibility to manage the ecosystem without noise.",
              ].map((item) => (
                <div key={item} className="flex gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-200/70" />
                  <p className="text-sm leading-6 text-white/45">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="solution" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="03 / Solution"
          title="One guided product journey across every role."
          description="The platform is shaped as a connected experience: storefront setup leads into product uploads, discovery leads into cart and checkout, and operational views keep everything manageable."
        />
        <motion.div {...fadeUp} className="grid gap-5 lg:grid-cols-[1fr_1.08fr]">
          <div className="glass-card flex flex-col justify-between rounded-[2rem] p-6 sm:p-8">
            <div>
              <div className="grid size-12 place-items-center rounded-2xl border border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-200">
                <Boxes className="size-5" />
              </div>
              <h3 className="mt-8 text-3xl font-medium tracking-[-0.04em] text-white">
                Designed as a living marketplace, not a set of screens.
              </h3>
              <p className="mt-5 text-sm leading-7 text-white/42">
                Every major feature is connected to the next action a user would naturally
                take, making the case study feel like a product walkthrough from the first section onward.
              </p>
            </div>
          </div>
          <ScreenshotFrame
            src="/projects/casa-di-arte/create-store.png"
            alt="Casa di Arté create store interface"
          />
        </motion.div>
      </section>

      <section id="features" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="04 / Features"
          title="The core product surfaces."
          description="Each feature supports a specific part of the marketplace loop, from onboarding supply to completing demand."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.06 }}
              className="glass-card group rounded-3xl p-6"
            >
              <div className="mb-10 grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-emerald-200 transition-colors group-hover:border-emerald-300/25 group-hover:bg-emerald-300/[0.08]">
                <feature.icon className="size-5" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-medium tracking-tight text-white">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/40">{feature.detail}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="architecture" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="05 / Architecture"
          title="A role-aware system underneath the interface."
          description="The architecture organizes the product around buyers, sellers, products, orders, cart state, and administrative control."
        />
        <motion.div {...fadeUp} className="glass-card rounded-[2rem] p-3">
          <ScreenshotFrame
            src="/projects/casa-di-arte/architecture.png"
            alt="Casa di Arté architecture diagram"
          />
        </motion.div>
      </section>

      <section id="journey" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="06 / Journey"
          title="From roles to a connected shopping flow."
        />
        <div className="relative ml-2 border-l border-white/[0.08] sm:ml-20">
          {journey.map(([number, title, detail], index) => (
            <motion.div
              key={title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.08 }}
              className="group relative grid gap-3 pb-12 pl-8 last:pb-0 sm:grid-cols-[8rem_1fr] sm:pl-12"
            >
              <span className="absolute -left-[5px] top-2 size-[9px] rounded-full border-2 border-[#050706] bg-white/25 transition group-hover:bg-emerald-300 group-hover:shadow-[0_0_15px_rgba(110,231,183,.55)]" />
              <span className="font-mono text-xs text-emerald-200/55">{number}</span>
              <div className="max-w-2xl">
                <h3 className="text-xl font-medium tracking-tight text-white/90">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/35">{detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="walkthrough" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="07 / Walkthrough"
          title="A visitor can follow the product by scrolling."
          description="The page moves through the experience in the same order the platform itself asks people to think: discover, create, manage, list, buy, and complete."
        />
        <div className="grid gap-5">
          {walkthrough.map((item, index) => (
            <motion.article
              key={item.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.04 }}
              className="glass-card grid overflow-hidden rounded-[2rem] p-3 lg:grid-cols-[0.82fr_1.18fr]"
            >
              <div className="flex flex-col justify-between p-5 sm:p-7 lg:p-8">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-200/55">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mt-6 text-3xl font-medium tracking-[-0.04em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/42">{item.caption}</p>
                </div>
              </div>
              <ScreenshotFrame src={item.src} alt={`Casa di Arté ${item.title} screen`} />
            </motion.article>
          ))}
        </div>
      </section>

      <section id="tech-stack" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="08 / Tech Stack"
          title="Built with a practical full-stack foundation."
          description="The stack supports responsive product screens, server-side marketplace behavior, structured data, and a clear separation between user roles."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {stack.map(([Icon, title, detail], index) => {
            const StackIcon = Icon as typeof Palette;
            return (
              <motion.div
                key={title as string}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: index * 0.08 }}
                className="glass-card rounded-3xl p-6 sm:p-7"
              >
                <div className="mb-8 grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-emerald-200">
                  <StackIcon className="size-5" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium tracking-tight text-white">{title as string}</h3>
                <p className="mt-3 text-sm leading-6 text-white/40">{detail as string}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section id="learnings" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="09 / Learnings"
          title="Product polish depends on flow, not just screens."
          description="The biggest lesson was how much a marketplace depends on sequencing. A good interface is not only about individual pages; it is about how each role moves from one decision to the next."
        />
        <motion.div {...fadeUp} className="glass-card rounded-[2rem] p-6 sm:p-9">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              "Role-based products need boundaries that feel invisible to users.",
              "Commerce flows work best when every action has a clear next step.",
              "Operational screens should be calmer and denser than customer-facing screens.",
            ].map((lesson) => (
              <div key={lesson} className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-5">
                <p className="text-sm leading-7 text-white/45">{lesson}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section-shell border-t border-white/[0.06] pb-20">
        <motion.div
          {...fadeUp}
          className="relative overflow-hidden rounded-[2.2rem] border border-white/[.08] bg-[radial-gradient(circle_at_50%_0%,rgba(89,207,140,0.12),transparent_42%),rgba(255,255,255,0.018)] px-6 py-16 sm:px-12 md:py-20"
        >
          <div className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-200/60 to-transparent" />
          <p className="font-mono text-[10px] uppercase tracking-[.22em] text-emerald-200/60">
            Next Case Study
          </p>
          <h2 className="mt-6 max-w-4xl text-balance text-4xl font-medium tracking-[-0.055em] text-white sm:text-6xl">
            Hybrid Fraud Detection Framework
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
            Semi-supervised AI framework for financial fraud detection, combining anomaly
            discovery with explainable classification.
          </p>
          <Link href="/#projects" className="primary-button mt-9">
            View Next Project
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
