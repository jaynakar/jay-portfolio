"use client";

import Image from "next/image";
import Link from "next/link";
import {
  casaFeatures,
  casaGallery,
  contact,
  fraudMetrics,
  fraudPipeline,
  fraudFigures,
  projects,
  skillGallery,
  watsonSteps,
  type ProjectId,
} from "@/lib/portfolio-data";
import { ScreenshotGallery, ThresholdExplorer } from "./interactive";
import { ProjectVisual } from "./project-visuals";
import { ContextCursor, Footer, ProgressBar, SiteHeader } from "./site-shell";
import { Arrow, Cross, Reveal, SectionLabel, TextLink } from "./ui";

function CaseHeading({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <Reveal>
      <SectionLabel number={number}>{title}</SectionLabel>
      {children}
    </Reveal>
  );
}

function FraudCase() {
  return (
    <>
      <section className="case-section">
        <div className="section-inner">
          <CaseHeading number="01" title="THE CHALLENGE">
            <h2 className="display-heading">
              FRAUD IS A SIGNAL
              <br />
              <em>PROBLEM.</em>
            </h2>
          </CaseHeading>
          <div className="case-copy-grid">
            <Reveal>
              <p className="case-lead">
                Only 492 of 284,807 transactions are fraudulent. In a dataset
                this imbalanced, accuracy can hide the very cases that matter.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <p>
                Conventional supervised models depend on labeled fraud history
                and can miss new patterns. Standalone autoencoders can surface
                unusual behavior, but do not provide clear class decisions.
                Default thresholds and synthetic labels can also weaken
                practical monitoring.
              </p>
              <p>
                The framework brings anomaly awareness, supervised
                classification, business-aware thresholds, and explainability
                into one workflow — without relying on accuracy alone.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="case-section case-section--tinted">
        <div className="section-inner">
          <CaseHeading number="02" title="THE SYSTEM / ARCHITECTURE">
            <h2 className="display-heading">
              FROM SIGNAL
              <br />
              <em>TO DECISION.</em>
            </h2>
          </CaseHeading>
          <div className="pipeline-list">
            {fraudPipeline.map((step, index) => (
              <Reveal key={step.title}>
                <div className="pipeline-step">
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  <Arrow
                    direction={
                      index === fraudPipeline.length - 1 ? "down" : "right"
                    }
                  />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="case-note">
            <Cross />
            <p>
              The autoencoder learns legitimate behavior. Its reconstruction
              error becomes an explicit feature — not a separate post-processing
              score — so XGBoost can use both known fraud patterns and
              anomaly-aware information.
            </p>
          </div>
        </div>
      </section>
      <section className="case-section">
        <div className="section-inner">
          <CaseHeading number="03" title="MODEL PERFORMANCE">
            <h2 className="display-heading">
              MEASURE WHAT
              <br />
              <em>MATTERS.</em>
            </h2>
          </CaseHeading>
          <div className="case-metrics">
            {fraudMetrics.map((metric) => (
              <Reveal key={metric.label}>
                <div className="case-metric">
                  <span>{metric.label}</span>
                  <strong>{metric.value}</strong>
                  <p>{metric.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="case-copy-grid threshold-layout">
            <Reveal>
              <h3>Thresholds are a product decision.</h3>
              <p>
                The default 0.5 cutoff is not always appropriate for fraud
                detection. The paper evaluates thresholds from 0.01 to 0.99,
                then selects 0.15 to improve recall while maintaining precision
                above 0.80.
              </p>
              <p>
                Explore the reported trade-offs. The numbers below are from the
                research paper, not a live model.
              </p>
            </Reveal>
            <Reveal>
              <ThresholdExplorer />
            </Reveal>
          </div>
        </div>
      </section>
      <section className="case-section case-section--tinted">
        <div className="section-inner">
          <CaseHeading number="04" title="ENGINEERING DECISIONS">
            <h2 className="display-heading">
              TRUST IS
              <br />
              <em>ENGINEERED.</em>
            </h2>
          </CaseHeading>
          <div className="case-detail-grid">
            {[
              [
                "01",
                "Anomaly-aware features",
                "Reconstruction error is integrated directly into supervised learning, creating a 31-feature hybrid space instead of synthetic labels.",
              ],
              [
                "02",
                "Business-aware evaluation",
                "Recall, precision, ROC-AUC, and threshold behavior matter more than accuracy alone when fraud is rare.",
              ],
              [
                "03",
                "SHAP explainability",
                "Global summaries and local explanations show how reconstruction error and transaction features influence individual decisions.",
              ],
              [
                "04",
                "Practical deployment",
                "The paper identifies a FastAPI + Streamlit demo path for validation; this portfolio does not claim a live deployed model.",
              ],
              [
                "05",
                "Leakage-aware preprocessing",
                "Data quality checks and StandardScaler are fitted on training data, then applied to testing data.",
              ],
              [
                "06",
                "Controlled comparison",
                "Random Forest and XGBoost are compared with original-feature baselines. XGBoost is selected for its performance on imbalanced, nonlinear data.",
              ],
            ].map(([number, title, detail]) => (
              <Reveal key={title}>
                <div className="case-detail">
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="case-section">
        <div className="section-inner">
          <CaseHeading number="05" title="FIGURES / FROM THE PAPER">
            <h2 className="display-heading">
              THE RESEARCH
              <br />
              <em>IN VIEW.</em>
            </h2>
          </CaseHeading>
          <Reveal>
            <ScreenshotGallery items={fraudFigures} label="Research figures" />
          </Reveal>
        </div>
      </section>
      <section className="case-section case-section--tinted">
        <div className="section-inner">
          <CaseHeading number="06" title="RESEARCH & LEARNINGS">
            <h2 className="display-heading">
              BEYOND THE
              <br />
              <em>MODEL.</em>
            </h2>
          </CaseHeading>
          <div className="case-copy-grid">
            <Reveal>
              <h3>A research-led development journey.</h3>
              <p>
                The work moved from the research gap and literature review to
                dataset analysis, preprocessing, autoencoder design, hybrid
                feature engineering, model comparison, threshold optimization,
                SHAP integration, and deployment validation.
              </p>
              <p>
                The paper evaluates a publicly available Kaggle dataset of
                anonymized European cardholder transactions. It contains Time,
                Amount, and PCA-transformed V1–V28 features.
              </p>
            </Reveal>
            <Reveal>
              <h3>What I learned.</h3>
              <p>
                Reconstruction error becomes more useful when treated as a
                supervised-learning feature. Imbalanced data needs a
                business-aware operating point. And a strong classifier becomes
                more trustworthy when its decisions can be reviewed and
                explained.
              </p>
              <p>
                The research is authored by Jay Dipesh Nakar with Prof. Aswathy
                Nair, Department of Computer Engineering, Marwadi University.
              </p>
              <TextLink
                href="/papers/Hybrid_Fraud_Detection_Research_Paper.pdf"
                external
              >
                READ THE RESEARCH PAPER
              </TextLink>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function CasaCase() {
  return (
    <>
      <section className="case-section">
        <div className="section-inner">
          <CaseHeading number="01" title="THE PROBLEM">
            <h2 className="display-heading">
              THREE ROLES.
              <br />
              <em>ONE EXPERIENCE.</em>
            </h2>
          </CaseHeading>
          <div className="case-copy-grid">
            <Reveal>
              <p className="case-lead">
                A marketplace has to serve buyers, sellers, and administrators
                without feeling like three disconnected products.
              </p>
            </Reveal>
            <Reveal>
              <p>
                Sellers need a clear path from account to active storefront.
                Buyers need trust, clarity, and a low-friction shopping flow.
                Admins need visibility without noise.
              </p>
              <p>
                Casa di Arté connects these roles into a coherent artisan
                commerce experience, from onboarding supply to completing
                demand.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="case-section case-section--tinted">
        <div className="section-inner">
          <CaseHeading number="02" title="THE PRODUCT / FEATURES">
            <h2 className="display-heading">
              EVERY ACTION
              <br />
              <em>HAS A NEXT STEP.</em>
            </h2>
          </CaseHeading>
          <div className="case-detail-grid">
            {casaFeatures.map((feature, index) => (
              <Reveal key={feature.title}>
                <div className="case-detail">
                  <span>0{index + 1}</span>
                  <h3>{feature.title}</h3>
                  <p>{feature.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="case-section">
        <div className="section-inner">
          <CaseHeading number="03" title="PRODUCT WALKTHROUGH">
            <h2 className="display-heading">
              FOLLOW THE
              <br />
              <em>FLOW.</em>
            </h2>
          </CaseHeading>
          <Reveal>
            <ScreenshotGallery items={casaGallery} />
          </Reveal>
        </div>
      </section>
      <section className="case-section case-section--tinted">
        <div className="section-inner">
          <CaseHeading number="04" title="SYSTEM ARCHITECTURE">
            <h2 className="display-heading">
              ROLE-AWARE
              <br />
              <em>UNDERNEATH.</em>
            </h2>
          </CaseHeading>
          <Reveal>
            <div className="architecture-image">
              <Image
                src="/projects/casa-di-arte/architecture.webp"
                alt="Casa di Arté architecture: React, Firebase Authentication, Cloud Firestore, and Cloudinary"
                width={1400}
                height={764}
                sizes="(max-width: 800px) 95vw, 1150px"
              />
            </div>
          </Reveal>
          <div className="case-copy-grid">
            <Reveal>
              <h3>A modular commerce foundation.</h3>
              <p>
                The architecture organizes buyers, sellers, products, orders,
                cart state, and administrative control into distinct surfaces.
                The supplied diagram documents Firebase Authentication, Cloud
                Firestore, and Cloudinary media storage.
              </p>
            </Reveal>
            <Reveal>
              <h3>Technology & product thinking.</h3>
              <p>
                The portfolio stack includes React, Node.js, MongoDB, and
                Express. The architecture diagram also shows Vite and Tailwind
                CSS. Responsive interfaces, API routes, structured data, and
                role-aware flows support the end-to-end product.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="case-section">
        <div className="section-inner">
          <CaseHeading number="05" title="JOURNEY & LEARNINGS">
            <h2 className="display-heading">
              FLOW BEFORE
              <br />
              <em>FINISH.</em>
            </h2>
          </CaseHeading>
          <div className="case-detail-grid">
            {[
              [
                "01",
                "Map the marketplace roles",
                "Buyer, seller, and admin workflows were separated so each surface could stay focused.",
              ],
              [
                "02",
                "Build the commerce spine",
                "Store creation, listings, cart, and checkout were connected into one coherent product path.",
              ],
              [
                "03",
                "Refine the operating views",
                "Dashboard and admin screens were shaped around clarity, repeat use, and quick scanning.",
              ],
            ].map(([number, title, detail]) => (
              <Reveal key={title}>
                <div className="case-detail">
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="case-closing">
            The biggest lesson: product polish depends on sequencing. A good
            interface is not only about individual pages; it is about how each
            role moves from one decision to the next.
          </p>
        </div>
      </section>
    </>
  );
}

function SkillCase() {
  return (
    <>
      <section className="case-section">
        <div className="section-inner">
          <CaseHeading number="01" title="THE IDEA">
            <h2 className="display-heading">
              EVERYONE CAN
              <br />
              <em>TEACH.</em>
            </h2>
          </CaseHeading>
          <div className="case-copy-grid">
            <Reveal>
              <p className="case-lead">
                Knowledge is more useful when it moves. Skill Share connects
                people who want to teach with people who want to learn.
              </p>
            </Reveal>
            <Reveal>
              <p>
                The platform brings intelligent discovery, real-time messaging,
                rich user profiles, and peer-led learning into one collaborative
                experience. It is built around the MERN stack: MongoDB, Express,
                React, and Node.js.
              </p>
              <p>
                Authentication, structured data models, and connected product
                flows make it more than a directory of courses.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="case-section case-section--tinted">
        <div className="section-inner">
          <CaseHeading number="02" title="PRODUCT WALKTHROUGH">
            <h2 className="display-heading">
              LEARN. SHARE.
              <br />
              <em>CONNECT.</em>
            </h2>
          </CaseHeading>
          <Reveal>
            <ScreenshotGallery items={skillGallery} />
          </Reveal>
        </div>
      </section>
      <section className="case-section">
        <div className="section-inner">
          <CaseHeading number="03" title="ENGINEERING">
            <h2 className="display-heading">
              A CONNECTED
              <br />
              <em>LEARNING LOOP.</em>
            </h2>
          </CaseHeading>
          <div className="case-detail-grid">
            {[
              [
                "01",
                "Discovery",
                "Course browsing and categories help people find knowledge relevant to their interests.",
              ],
              [
                "02",
                "Real-time collaboration",
                "Messaging connects learners and instructors in a more immediate, human way.",
              ],
              [
                "03",
                "Identity & profiles",
                "Authentication and rich profiles give participants a clear place in the community.",
              ],
              [
                "04",
                "Full-stack structure",
                "React interfaces connect to Node.js and Express APIs, with MongoDB data models supporting the platform.",
              ],
            ].map(([number, title, detail]) => (
              <Reveal key={title}>
                <div className="case-detail">
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function WatsonCase() {
  return (
    <>
      <section className="case-section">
        <div className="section-inner">
          <CaseHeading number="01" title="THE IDEA">
            <h2 className="display-heading">
              TEXT IS A<br />
              <em>SIGNAL.</em>
            </h2>
          </CaseHeading>
          <div className="case-copy-grid">
            <Reveal>
              <p className="case-lead">
                Customer feedback contains useful information, but it rarely
                arrives in a tidy format.
              </p>
            </Reveal>
            <Reveal>
              <p>
                This project turns unstructured text into clear sentiment
                insights using IBM Watson Natural Language Understanding and
                cloud APIs. The workflow supports positive, neutral, and
                negative sentiment classes.
              </p>
              <p>
                The focus is on a practical NLP experience: understand the
                input, process it reliably, and make the output interpretable.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
      <section className="case-section case-section--tinted">
        <div className="section-inner">
          <CaseHeading number="02" title="THE WORKFLOW">
            <h2 className="display-heading">
              FROM LANGUAGE
              <br />
              <em>TO MEANING.</em>
            </h2>
          </CaseHeading>
          <div className="pipeline-list">
            {watsonSteps.map((step, index) => (
              <Reveal key={step.title}>
                <div className="pipeline-step">
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  <Arrow
                    direction={
                      index === watsonSteps.length - 1 ? "down" : "right"
                    }
                  />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="case-note">
            <Cross />
            <p>
              This page explains the project workflow. The visual is
              illustrative and does not call a live Watson API or invent model
              results.
            </p>
          </div>
        </div>
      </section>
      <section className="case-section">
        <div className="section-inner">
          <CaseHeading number="03" title="THE OUTCOME">
            <h2 className="display-heading">
              CLEARER
              <br />
              <em>INSIGHT.</em>
            </h2>
          </CaseHeading>
          <div className="case-detail-grid">
            {[
              [
                "01",
                "Positive",
                "Feedback that expresses favorable sentiment can be recognized as a distinct class.",
              ],
              [
                "02",
                "Neutral",
                "Text without a clear positive or negative direction remains visible rather than being forced into a binary choice.",
              ],
              [
                "03",
                "Negative",
                "Unfavorable feedback is surfaced as a separate signal for review and action.",
              ],
            ].map(([number, title, detail]) => (
              <Reveal key={title}>
                <div className="case-detail">
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="case-closing">
            Built with IBM Watson, NLP, Python, and REST APIs. The project is
            part of the IBM Watson AI Practitioner milestone in the portfolio.
          </p>
        </div>
      </section>
    </>
  );
}

export function CaseStudy({ id }: { id: ProjectId }) {
  const project = projects.find((item) => item.id === id)!;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <>
      <ProgressBar />
      <SiteHeader caseStudy />
      <ContextCursor />
      <main
        id="main-content"
        className={`page-enter case-page case-page--${id}`}
      >
        <section id="top" className="case-hero">
          <div className="section-inner">
            <div className="case-hero__top">
              <SectionLabel number={project.number}>
                {project.category}
              </SectionLabel>
              <span>CASE FILE / 0{projects.indexOf(project) + 1}</span>
            </div>
            <div className="case-hero__grid">
              <div>
                <h1>
                  {project.title}
                  <span>.</span>
                </h1>
                <p>{project.description}</p>
                <div className="case-hero__actions">
                  <a href="#overview" className="button button--primary">
                    EXPLORE THE CASE <Arrow direction="down" />
                  </a>
                  {id === "fraud" ? (
                    <TextLink
                      href="/papers/Hybrid_Fraud_Detection_Research_Paper.pdf"
                      external
                    >
                      RESEARCH PAPER
                    </TextLink>
                  ) : (
                    <TextLink href={contact.github} external>
                      GITHUB PROFILE
                    </TextLink>
                  )}
                </div>
              </div>
              <div className="case-hero__visual">
                <ProjectVisual id={id} large />
              </div>
            </div>
            <div id="overview" className="case-meta">
              <div>
                <span>ROLE</span>
                <strong>
                  {id === "fraud"
                    ? "ML research & engineering"
                    : id === "watson"
                      ? "NLP engineering"
                      : "Full-stack product build"}
                </strong>
              </div>
              <div>
                <span>FOCUS</span>
                <strong>
                  {id === "fraud"
                    ? "Explainable fraud detection"
                    : id === "casa"
                      ? "Artisan commerce"
                      : id === "skill"
                        ? "Peer-led learning"
                        : "Sentiment analysis"}
                </strong>
              </div>
              <div>
                <span>STACK</span>
                <strong>{project.tags.join(" / ")}</strong>
              </div>
              <div>
                <span>LINKS</span>
                <TextLink href={contact.github} external>
                  GITHUB PROFILE
                </TextLink>
              </div>
            </div>
          </div>
        </section>
        {id === "fraud" ? (
          <FraudCase />
        ) : id === "casa" ? (
          <CasaCase />
        ) : id === "skill" ? (
          <SkillCase />
        ) : (
          <WatsonCase />
        )}
        <section className="case-next">
          <div className="section-inner">
            <SectionLabel number="NEXT">KEEP EXPLORING</SectionLabel>
            <Link href={next.href} data-cursor="NEXT ↗">
              <h2>
                {next.shortTitle}
                <span>.</span>
              </h2>
              <Arrow />
            </Link>
            <TextLink href="/#projects">ALL SELECTED WORK</TextLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
