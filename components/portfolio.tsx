"use client";

import Link from "next/link";
import { contact, projects } from "@/lib/portfolio-data";
import { EmailCopy, SkillsConsole, Timeline } from "./interactive";
import { ProjectVisual } from "./project-visuals";
import { SignalSculpture } from "./signal-sculpture";
import { ContextCursor, Footer, ProgressBar, SiteHeader } from "./site-shell";
import { Arrow, Cross, Reveal, SectionLabel, TextLink } from "./ui";

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="status-dot" /> FULL-STACK DEVELOPER <span>/</span>{" "}
            AI & ML ENGINEER
          </div>
          <h1>
            THINK IN
            <br />
            SYSTEMS<span>.</span>
          </h1>
          <div className="hero-intro">
            <span className="hero-intro__line" />
            <p>
              I’m <strong>Jay Nakar.</strong> I turn complex ideas into
              intelligent digital experiences — from the first line of code to
              the last detail.
            </p>
          </div>
          <div className="hero-actions">
            <a href="#projects" className="button button--primary">
              EXPLORE MY WORK <Arrow direction="down" />
            </a>
            <a href="#about" className="hero-secondary">
              A LITTLE ABOUT ME <Arrow />
            </a>
          </div>
        </div>
        <div className="hero-art">
          <SignalSculpture />
        </div>
        <div className="hero-index">
          <span>01 / 05</span>
          <span>ENGINEERED TO FEEL DIFFERENT.</span>
        </div>
        <a href="#about" className="scroll-cue">
          <span className="scroll-cue__line" />
          <span>SCROLL TO EXPLORE</span>
          <Arrow direction="down" />
        </a>
      </div>
      <div className="hero-bottom">
        <div>
          <span>01</span> FULL-STACK ENGINEERING
        </div>
        <div>
          <span>02</span> APPLIED INTELLIGENCE
        </div>
        <div>
          <span>03</span> HUMAN-CENTERED PRODUCTS
        </div>
        <div className="hero-bottom__available">
          <i /> AVAILABLE FOR AMBITIOUS PROJECTS <Arrow />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section">
      <div className="section-inner">
        <Reveal>
          <SectionLabel number="01">THE HUMAN BEHIND THE CODE</SectionLabel>
        </Reveal>
        <div className="about-grid">
          <Reveal>
            <h2 className="display-heading">
              CURIOSITY IS
              <br />
              THE <em>CONSTANT.</em>
            </h2>
            <div className="about-signature">
              <span>
                JAY NAKAR<span>.</span>
              </span>
              <Cross />
              <span>
                RAJKOT, INDIA
                <br />
                BUILDING FOR EVERYWHERE.
              </span>
            </div>
          </Reveal>
          <Reveal delay={120} className="about-copy">
            <p className="about-lead">
              I like getting to the bottom of things. Then building something
              better.
            </p>
            <p>
              My work lives at the intersection of software engineering, data,
              and applied AI. I’m interested in what makes a system useful:
              clear thinking, thoughtful architecture, and the small details
              that make it feel effortless.
            </p>
            <p>
              From a fraud detection framework to a marketplace for makers, I
              build end to end — and stay curious about what comes next.
            </p>
            <div className="about-facts">
              <div>
                <span>01 / FOCUS</span>
                <strong>Full-stack & AI/ML</strong>
              </div>
              <div>
                <span>02 / APPROACH</span>
                <strong>Think. Build. Iterate.</strong>
              </div>
              <div>
                <span>03 / EDUCATION</span>
                <strong>Computer Engineering</strong>
                <small>Marwadi University · Rajkot</small>
              </div>
              <div>
                <span>04 / MINDSET</span>
                <strong>Always in progress.</strong>
              </div>
            </div>
            <TextLink href="#experience">MORE ABOUT MY JOURNEY</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-inner">
        <Reveal>
          <SectionLabel number="02">THE TOOLKIT</SectionLabel>
          <div className="section-heading-row">
            <h2 className="display-heading">
              GOOD TOOLS.
              <br />
              <em>BETTER SYSTEMS.</em>
            </h2>
            <p>
              Technology is the means, not the point.
              <br />
              Here’s what I use to make good ideas work.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <SkillsConsole />
        </Reveal>
        <div className="skills-footnote">
          <span>
            <i /> ALWAYS LEARNING. ALWAYS BUILDING.
          </span>
          <span>THE STACK IS A STARTING POINT, NOT A LIMIT.</span>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-inner">
        <Reveal>
          <SectionLabel number="03">SELECTED WORK / 01—04</SectionLabel>
          <div className="section-heading-row">
            <h2 className="display-heading">
              PROOF, NOT
              <br />
              <em>PROMISES.</em>
            </h2>
            <p>
              Four projects. Different problems.
              <br />
              The same attention to what matters.
            </p>
          </div>
        </Reveal>
        <div className="project-list">
          {projects.map((project, index) => (
            <Reveal key={project.id}>
              <Link
                href={project.href}
                className={`project-row${index < 2 ? " project-row--featured" : " project-row--compact"} project-row--${project.id}`}
                data-cursor="VIEW ↗"
                aria-label={`Open ${project.title} case study`}
              >
                <div className="project-info">
                  <div className="project-kicker">
                    <span>
                      {project.number} / {project.category}
                    </span>
                    <span>
                      CASE STUDY <Arrow />
                    </span>
                  </div>
                  <h3>
                    {project.title}
                    <span>.</span>
                  </h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <div className="project-open">
                    EXPLORE THE CASE STUDY <Arrow />
                  </div>
                </div>
                <div className="project-art">
                  <ProjectVisual id={project.id} />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="projects-note">
          <span>THE DETAILS ARE IN THE ENGINEERING.</span>
          <TextLink href={contact.github} external>
            MORE ON GITHUB
          </TextLink>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="achievements" className="section journey-section">
      <div className="section-inner">
        <Reveal>
          <SectionLabel number="04">THE JOURNEY SO FAR</SectionLabel>
          <div className="journey-grid">
            <div>
              <h2 className="display-heading">
                STILL
                <br />
                <em>BECOMING.</em>
              </h2>
              <p className="journey-intro">
                Progress isn’t a straight line.
                <br />
                It’s showing up, asking better questions, and building again.
              </p>
              <div id="experience" className="education">
                <span className="education__label">
                  <Cross /> EDUCATION / EXPERIENCE
                </span>
                <h3>Computer Engineering</h3>
                <p>Marwadi University · Rajkot, India</p>
                <div>
                  <span>PROJECT EXPERIENCE</span>
                  <p>
                    Independent full-stack & AI/ML projects.
                    <br />
                    Learning by making things that work.
                  </p>
                </div>
                <TextLink href="/projects/hybrid-fraud-detection">
                  EXPLORE THE RESEARCH
                </TextLink>
              </div>
            </div>
            <Timeline />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        <Reveal>
          <SectionLabel number="05" light>
            THE NEXT GOOD THING STARTS HERE
          </SectionLabel>
          <div className="contact-top">
            <h2>
              HAVE A<br />
              GOOD <em>PROBLEM?</em>
            </h2>
            <a
              href={`mailto:${contact.email}`}
              className="contact-arrow"
              aria-label="Email Jay Nakar"
            >
              <Arrow />
            </a>
          </div>
          <div className="contact-bottom">
            <div>
              <p>
                I’m open to ambitious products, intelligent systems, and
                collaborations that push good ideas into the real world.
              </p>
              <a className="contact-email" href={`mailto:${contact.email}`}>
                {contact.email}
                <Arrow />
              </a>
              <EmailCopy />
            </div>
            <div className="contact-socials">
              <span>FIND ME ELSEWHERE</span>
              <TextLink href={contact.github} external>
                GITHUB
              </TextLink>
              <TextLink href={contact.linkedin} external>
                LINKEDIN
              </TextLink>
              <a href={`mailto:${contact.alternateEmail}`}>
                {contact.alternateEmail}
                <Arrow />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Portfolio() {
  return (
    <>
      <ProgressBar />
      <SiteHeader />
      <ContextCursor />
      <main id="main-content" className="page-enter">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
