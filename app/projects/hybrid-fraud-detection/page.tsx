"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BrainCircuit,
  CheckCircle2,
  Database,
  Eye,
  Gauge,
  GitBranch,
  Layers3,
  LineChart,
  Network,
  Scale,
  Server,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const ease = [0.22, 1, 0.36, 1] as const;
const imageBase = "/projects/hybrid-fraud-detection";
const paperHref = "/papers/Hybrid_Fraud_Detection_Research_Paper.pdf";
const githubHref = "https://github.com/jaynakar";

const fadeUp = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease },
};

const glance = [
  ["Research Type", "Hybrid fraud detection framework"],
  ["Dataset", "Kaggle credit card data: 284,807 transactions, 492 fraud cases"],
  ["Hybrid Feature Space", "30 transaction features + autoencoder reconstruction error"],
  ["Performance", "0.97 ROC-AUC, 0.86 fraud recall, 0.81 precision"],
];

const challengePoints = [
  "Fraudulent transactions account for only 492 of 284,807 records in the Kaggle dataset, creating a severe 0.17% class imbalance.",
  "Conventional supervised models can report high overall accuracy while still missing the minority fraud class.",
  "Standalone autoencoders can surface unusual behavior, but they do not provide clear class-based fraud decisions on their own.",
  "Many prior approaches depend on default 0.5 thresholds, artificial labels, or synthetic oversampling, which can weaken practical fraud monitoring.",
  "Financial environments need transparent predictions, so the final model has to explain how features influence a fraud decision.",
];

const pipeline = [
  {
    title: "Autoencoder",
    detail: "Trained exclusively on legitimate transactions to learn normal behavior from the credit card dataset.",
    icon: BrainCircuit,
  },
  {
    title: "Reconstruction Error",
    detail: "Calculated as mean squared error between the original transaction vector and reconstructed output.",
    icon: Activity,
  },
  {
    title: "Hybrid Feature Vector",
    detail: "Creates a 31-feature space by adding reconstruction error to the original transaction features.",
    icon: Layers3,
  },
  {
    title: "XGBoost",
    detail: "Selected as the final classifier for imbalanced data, nonlinear relationships, and robustness against overfitting.",
    icon: Network,
  },
  {
    title: "Threshold Optimization",
    detail: "Tests thresholds from 0.01 to 0.99 and selects 0.15 to keep precision above 0.80 while lifting recall.",
    icon: SlidersHorizontal,
  },
  {
    title: "SHAP Explainability",
    detail: "Uses global summaries and local explanations to show how reconstruction error and other features drive predictions.",
    icon: Sparkles,
  },
];

const innovations = [
  {
    title: "Autoencoder-based Anomaly Detection",
    detail: "The autoencoder compresses legitimate transactions into a latent representation and reconstructs them to expose abnormal behavior.",
    icon: BrainCircuit,
  },
  {
    title: "Hybrid Feature Engineering",
    detail: "Reconstruction error is not used only for post-processing; it becomes an explicit supervised-learning feature.",
    icon: Layers3,
  },
  {
    title: "Business-aware Threshold Optimization",
    detail: "The selected 0.15 threshold is chosen from a precision-recall analysis with precision constrained at 0.80 or higher.",
    icon: Gauge,
  },
  {
    title: "SHAP Explainability",
    detail: "SHAP explains both global feature influence and individual fraud decisions, supporting use in regulated financial workflows.",
    icon: Eye,
  },
  {
    title: "Imbalance-aware Evaluation",
    detail: "Evaluation emphasizes fraud recall, precision, ROC-AUC, threshold behavior, and false-negative reduction rather than accuracy alone.",
    icon: Scale,
  },
  {
    title: "Deployment-ready Prototype",
    detail: "The paper identifies FastAPI and Streamlit validation as part of the framework's practical deployment readiness.",
    icon: Server,
  },
];

const architectureSteps = [
  ["Data preprocessing", "Check for missing values and inconsistencies, then split data so training transformations do not leak into testing."],
  ["Feature scaling", "Apply StandardScaler to normalize input distributions before autoencoder training."],
  ["Autoencoder training", "Train only on legitimate transactions so the model learns normal cardholder behavior."],
  ["Reconstruction error generation", "Use mean squared reconstruction loss as the anomaly indicator for every transaction."],
  ["Hybrid feature engineering", "Combine original PCA-anonymized transaction features, Time, Amount, and reconstruction error into 31 features."],
  ["Supervised classification", "Train Random Forest and XGBoost on hybrid features, with original-feature baselines for comparison."],
  ["Threshold optimization", "Evaluate thresholds from 0.01 to 0.99 and select 0.15 for the precision-recall tradeoff."],
  ["SHAP analysis", "Use global and local SHAP explanations to inspect feature influence, including reconstruction error."],
  ["Fraud prediction", "Produce an interpretable class decision suitable for practical monitoring workflows."],
];

const journey = [
  ["01", "Research", "Framed fraud detection as a problem of imbalance, evolving attack behavior, and explainable decision-making."],
  ["02", "Literature Review", "Compared supervised models, autoencoder anomaly detection, hybrid methods, imbalance handling, and explainability gaps."],
  ["03", "Dataset Analysis", "Profiled the Kaggle European cardholder dataset with 284,807 transactions and 492 fraud labels."],
  ["04", "Preprocessing", "Checked data quality, applied StandardScaler, and kept preprocessing fitted on training data to avoid leakage."],
  ["05", "Autoencoder Design", "Trained the autoencoder on legitimate transactions to produce reconstruction-error anomaly scores."],
  ["06", "Hybrid Feature Engineering", "Merged reconstruction error with original transaction features to create a 31-feature model input."],
  ["07", "Model Training", "Compared supervised baselines and trained Random Forest and XGBoost using the hybrid feature space."],
  ["08", "Threshold Optimization", "Evaluated thresholds from 0.01 to 0.99 and selected 0.15 with precision held above 0.80."],
  ["09", "SHAP Integration", "Used local and global SHAP explanations to inspect how reconstruction error and transaction features influence predictions."],
  ["10", "Deployment Prototype", "Validated deployment readiness through a FastAPI + Streamlit demo path described in the paper."],
];

const metrics = [
  ["0.97", "ROC-AUC", "Reported ROC-AUC for the proposed method on the Kaggle Credit Card Fraud dataset."],
  ["0.86", "Fraud Recall", "Fraud recall achieved by the hybrid XGBoost model at the optimized threshold."],
  ["0.81", "Precision", "Precision maintained while improving recall at the selected operating point."],
  ["284,807", "Transactions", "Dataset size, including 492 labeled fraudulent transactions from European cardholders."],
  ["0.17%", "Fraud Ratio", "Class imbalance level that drives the need for recall-aware model selection."],
  ["0.15", "Threshold", "Selected threshold after evaluating precision-recall behavior from 0.01 to 0.99."],
];

const thresholdTradeoff = [
  ["0.30", "0.93", "0.82"],
  ["0.20", "0.88", "0.84"],
  ["0.15", "0.81", "0.86"],
  ["0.10", "0.74", "0.90"],
];

const contributions = [
  "Direct integration of autoencoder reconstruction error as an explicit supervised-learning feature.",
  "Business-aware threshold selection tailored to fraud detection instead of relying on a default 0.5 cutoff.",
  "Reduced reliance on artificial data generation techniques that can distort anomaly characteristics.",
  "Improved fraud recall while maintaining controlled precision above the paper's 0.80 business constraint.",
  "Clear, interpretable predictions supported by SHAP-based local and global explanations.",
  "Practical deployment readiness through a pipeline that can be validated with FastAPI and Streamlit.",
];

const stack = [
  ["Machine Learning", ["Autoencoder", "Random Forest", "XGBoost", "SHAP"]],
  ["Data Processing", ["Python", "StandardScaler", "PCA features", "Train-test split"]],
  ["Evaluation", ["ROC-AUC", "Recall", "Precision", "Threshold analysis"]],
  ["Deployment", ["FastAPI", "Streamlit", "Scoring pipeline", "Fraud prediction flow"]],
  ["Development Tools", ["Kaggle dataset", "Scikit-learn", "Experiment comparison", "Research workflow"]],
];

const imagePanels = [
  {
    src: `${imageBase}/workflow.png`,
    title: "Workflow",
    caption: "The paper's workflow begins with preprocessing, moves through autoencoder reconstruction error, and ends with SHAP-supported fraud decisions.",
  },
  {
    src: `${imageBase}/dashboard.png`,
    title: "Dashboard",
    caption: "A reserved dashboard slot for the reported ROC-AUC, recall, precision, fraud ratio, and selected threshold.",
  },
  {
    src: `${imageBase}/shap.png`,
    title: "SHAP Explainability",
    caption: "A reserved frame for global SHAP summaries and local explanations of individual fraud predictions.",
  },
  {
    src: `${imageBase}/threshold.png`,
    title: "Threshold Analysis",
    caption: "A reserved frame for the 0.30, 0.20, 0.15, and 0.10 threshold precision-recall comparison.",
  },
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

function ImageFrame({
  src,
  title,
  caption,
  priority = false,
}: {
  src: string;
  title: string;
  caption: string;
  priority?: boolean;
}) {
  const [missing, setMissing] = useState(false);

  return (
    <div className="glass-card group relative overflow-hidden rounded-[2rem] p-3">
      <div className="relative min-h-[18rem] overflow-hidden rounded-[1.35rem] border border-white/[0.08] bg-black/35 sm:min-h-[24rem]">
        {!missing ? (
          <Image
            src={src}
            alt={`${title} visual for Hybrid Fraud Detection Framework`}
            width={1920}
            height={1080}
            priority={priority}
            onError={() => setMissing(true)}
            className="h-full min-h-[18rem] w-full object-cover opacity-90 transition duration-500 group-hover:scale-[1.015] group-hover:opacity-100 sm:min-h-[24rem]"
            sizes="(min-width: 1024px) 68rem, 100vw"
          />
        ) : (
          <div className="flex min-h-[18rem] flex-col justify-between bg-[radial-gradient(circle_at_50%_0%,rgba(110,231,183,0.09),transparent_40%),linear-gradient(rgba(255,255,255,0.022)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.022)_1px,transparent_1px)] bg-[length:auto,44px_44px,44px_44px] p-6 sm:min-h-[24rem] sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-200/55">
                Image-ready frame
              </span>
              <span className="rounded-full border border-white/[0.08] px-3 py-1.5 font-mono text-[9px] text-white/28">
                {src.replace(`${imageBase}/`, "")}
              </span>
            </div>
            <div className="mx-auto grid size-24 place-items-center rounded-[2rem] border border-emerald-300/15 bg-emerald-300/[0.055] text-emerald-200/70 shadow-[0_0_70px_rgba(110,231,183,0.08)]">
              <BarChart3 className="size-9" strokeWidth={1.3} />
            </div>
            <div>
              <h3 className="text-2xl font-medium tracking-[-0.04em] text-white">{title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/38">{caption}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function MetricCard({
  value,
  label,
  detail,
  index,
}: {
  value: string;
  label: string;
  detail: string;
  index: number;
}) {
  return (
    <motion.div
      {...fadeUp}
      transition={{ ...fadeUp.transition, delay: index * 0.06 }}
      className="fraud-metric-card fraud-metric-card--accent rounded-3xl p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
          {label}
        </div>
        <span className="size-1.5 rounded-full bg-emerald-200/70 shadow-[0_0_16px_rgba(110,231,183,0.55)]" />
      </div>
      <div className="mt-5 text-4xl font-medium tracking-[-0.055em] text-white sm:text-5xl">
        {value}
      </div>
      <p className="mt-4 text-sm leading-6 text-white/38">{detail}</p>
    </motion.div>
  );
}

function ConfusionMatrix() {
  return (
    <div className="glass-card rounded-[2rem] p-5 sm:p-7">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
            Confusion Matrix
          </p>
          <h3 className="mt-2 text-2xl font-medium tracking-[-0.04em] text-white">
            Tuned for fraud recovery
          </h3>
        </div>
        <ShieldCheck className="size-6 text-emerald-200/70" strokeWidth={1.5} />
      </div>
      <div className="grid grid-cols-[5rem_repeat(2,1fr)] gap-2 text-center text-xs sm:grid-cols-[7rem_repeat(2,1fr)]">
        <div />
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 text-white/38">
          Predicted legit
        </div>
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 text-white/38">
          Predicted fraud
        </div>
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 text-white/38">
          Actual legit
        </div>
        <div className="rounded-xl border border-emerald-300/15 bg-emerald-300/[0.045] p-5">
          <div className="text-2xl font-medium text-white">TN</div>
          <div className="mt-2 text-[10px] text-white/30">Legitimate cleared</div>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-5">
          <div className="text-2xl font-medium text-white">FP</div>
          <div className="mt-2 text-[10px] text-white/30">Review queue</div>
        </div>
        <div className="rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 text-white/38">
          Actual fraud
        </div>
        <div className="rounded-xl border border-rose-300/15 bg-rose-300/[0.035] p-5">
          <div className="text-2xl font-medium text-white">FN</div>
          <div className="mt-2 text-[10px] text-white/30">Missed fraud</div>
        </div>
        <div className="rounded-xl border border-emerald-300/20 bg-emerald-300/[0.07] p-5 shadow-[0_0_36px_rgba(110,231,183,0.06)]">
          <div className="text-2xl font-medium text-white">TP</div>
          <div className="mt-2 text-[10px] text-white/30">Recovered fraud</div>
        </div>
      </div>
      <div className="mt-6 overflow-hidden rounded-2xl border border-white/[0.06]">
        <div className="grid grid-cols-3 bg-white/[0.035] px-4 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
          <span>Threshold</span>
          <span>Precision</span>
          <span>Recall</span>
        </div>
        {thresholdTradeoff.map(([threshold, precision, recall]) => (
          <div
            key={threshold}
            className={`grid grid-cols-3 border-t border-white/[0.06] px-4 py-3 text-sm ${
              threshold === "0.15"
                ? "bg-emerald-300/[0.055] text-emerald-100"
                : "bg-white/[0.015] text-white/45"
            }`}
          >
            <span>{threshold}</span>
            <span>{precision}</span>
            <span>{recall}</span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm leading-6 text-white/35">
        The paper reports precision-recall trade-offs rather than raw confusion-matrix counts. The selected 0.15 threshold keeps precision above 0.80 while improving fraud recall to 0.86.
      </p>
    </div>
  );
}

function PipelineVisual() {
  return (
    <motion.div
      {...fadeUp}
      className="glass-card relative overflow-hidden rounded-[2rem] p-5 sm:p-7"
    >
      <div className="pointer-events-none absolute right-0 top-0 size-72 rounded-full bg-emerald-300/[0.06] blur-3xl" />
      <div className="relative grid gap-3 lg:grid-cols-6">
        {pipeline.map((step, index) => (
          <div key={step.title} className="relative">
            <div className="workflow-node group flex h-full min-h-[11rem] flex-col justify-between rounded-2xl p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-emerald-200/75 transition group-hover:border-emerald-300/25 group-hover:bg-emerald-300/[0.07]">
                  <step.icon className="size-4" strokeWidth={1.5} />
                </span>
                <span className="font-mono text-[9px] text-white/25">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <h3 className="text-base font-medium tracking-tight text-white/90">{step.title}</h3>
                <p className="mt-2 text-xs leading-5 text-white/35">{step.detail}</p>
              </div>
            </div>
            {index < pipeline.length - 1 && (
              <span className="absolute -right-2 top-1/2 z-10 hidden size-4 -translate-y-1/2 rounded-full border border-emerald-300/20 bg-[#07100b] text-emerald-200/70 lg:grid lg:place-items-center">
                <ArrowRight className="size-2.5" />
              </span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function HybridFraudDetectionPage() {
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
          <Link href="/" className="font-mono text-[10px] uppercase tracking-[0.24em] text-emerald-200/70">
            Jay Nakar
          </Link>
        </nav>
      </header>

      <section className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32 sm:px-8">
        <div className="ambient-grid absolute inset-0" />
        <div className="hero-glow absolute left-[8%] top-[15%] size-[38rem] rounded-full" />
        <div className="absolute right-[-12rem] top-[22%] size-[28rem] rounded-full bg-indigo-300/[0.045] blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#050706] to-transparent" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
              className="mb-5 font-mono text-xs uppercase tracking-[0.24em] text-emerald-200/55"
            >
              Machine Learning Case Study
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease }}
              className="max-w-5xl text-[clamp(3.1rem,8vw,7.1rem)] font-medium leading-[0.88] tracking-[-0.075em] text-white"
            >
              Hybrid Fraud
              <br />
              <span className="text-gradient">Detection Framework</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease }}
              className="mt-7 max-w-xl text-lg leading-8 text-emerald-100/72"
            >
              Autoencoder-Based Anomaly Detection and Supervised Learning
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26, ease }}
              className="mt-5 max-w-xl text-base leading-7 text-white/45"
            >
              The research addresses fraud detection in high-volume digital payment systems where fraudulent activity is rare, attack behavior evolves, and missed cases carry financial and trust costs. The framework combines autoencoder reconstruction error, XGBoost classification, threshold optimization, and SHAP explanations into one practical workflow.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.36, ease }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <a href={githubHref} target="_blank" rel="noreferrer" className="primary-button group">
                View GitHub Repository
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a href={paperHref} target="_blank" rel="noreferrer" className="secondary-button">
                Read Research Paper
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease }}
            className="relative"
          >
            <div className="glass-card relative overflow-hidden rounded-[2rem] p-5 sm:p-6">
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-200/55 to-transparent" />
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-200">
                    <ShieldCheck className="size-4" strokeWidth={1.5} />
                  </span>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
                      Hybrid fraud engine
                    </p>
                    <p className="mt-1 text-sm text-white/65">Autoencoder + XGBoost research prototype</p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-300/15 bg-emerald-300/[0.06] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-emerald-100/70">
                  Explainable
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {metrics.slice(0, 4).map(([value, label]) => (
                  <div key={label} className="fraud-metric-card rounded-2xl p-4">
                    <p className="font-mono text-[9px] uppercase tracking-[0.13em] text-white/27">
                      {label}
                    </p>
                    <p className="mt-3 text-3xl font-medium tracking-[-0.05em] text-white">
                      {value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-2xl border border-white/[0.06] bg-black/20 p-4">
                <div className="flex items-center gap-2.5 font-mono text-[8px] uppercase tracking-[0.12em] text-white/30 sm:text-[9px]">
                  <span>Autoencoder</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-emerald-300/45 to-white/10" />
                  <span className="text-emerald-200/70">error feature</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/10 to-indigo-300/35" />
                  <span>XGBoost</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="glance" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="01 / Project at a Glance"
          title="A fraud model built around anomaly signal, supervised judgment, and explainability."
          description="The paper evaluates the framework on the Kaggle Credit Card Fraud Detection dataset: anonymized European cardholder transactions with Time, Amount, and PCA-transformed V1-V28 features."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {glance.map(([label, value], index) => (
            <motion.div
              key={label}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.07 }}
              className="glass-card rounded-3xl p-6"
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

      <section id="challenge" className="section-shell border-t border-white/[0.06]">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <SectionIntro
            eyebrow="02 / The Challenge"
            title="Fraud detection is a signal problem hiding inside a scale problem."
            description="The paper identifies a practical gap in existing approaches: supervised models depend heavily on labeled fraud history, standalone autoencoders produce no clear class decisions, and many systems overlook threshold optimization and explainability."
          />
          <motion.div {...fadeUp} className="glass-card rounded-[2rem] p-6 sm:p-8">
            <div className="grid gap-4">
              {challengePoints.map((item) => (
                <div key={item} className="flex gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
                  <ShieldAlert className="mt-0.5 size-4 shrink-0 text-emerald-200/70" />
                  <p className="text-sm leading-6 text-white/45">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="solution" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="03 / The Solution"
          title="A hybrid framework that lets anomaly detection and classification strengthen each other."
          description="The autoencoder is trained only on legitimate transactions. Its reconstruction error is then added to the original transaction features, allowing XGBoost to classify with both known fraud patterns and anomaly-aware information."
        />
        <PipelineVisual />
      </section>

      <section id="innovations" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="04 / Core Innovations"
          title="Engineering decisions shaped around imbalance and trust."
          description="The work improves on prior approaches by integrating reconstruction error directly, tuning the operating threshold for business constraints, and explaining predictions with SHAP."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {innovations.map((item, index) => (
            <motion.article
              key={item.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.05 }}
              className="glass-card group rounded-3xl p-6"
            >
              <div className="mb-9 grid size-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.05] text-emerald-200 transition-colors group-hover:border-emerald-300/25 group-hover:bg-emerald-300/[0.08]">
                <item.icon className="size-5" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-medium tracking-tight text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/40">{item.detail}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="architecture" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="05 / System Architecture"
          title="From raw transactions to explainable fraud decisions."
          description="The paper's methodology moves from data preprocessing to scaled features, autoencoder reconstruction, hybrid feature construction, supervised classification, threshold tuning, and SHAP-based interpretation."
        />
        <ImageFrame
          src={`${imageBase}/architecture.png`}
          title="Architecture"
          caption="A framed slot for the paper's hybrid architecture diagram, ready for the final figure while preserving the page layout."
          priority
        />
        <motion.div {...fadeUp} className="mt-6 grid gap-3 md:grid-cols-3">
          {architectureSteps.map(([title, detail], index) => (
            <div key={title} className="rounded-2xl border border-white/[0.06] bg-white/[0.025] p-4">
              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-emerald-200/45">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-3 text-base font-medium text-white/88">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-white/35">{detail}</p>
            </div>
          ))}
        </motion.div>
      </section>

      <section id="journey" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="06 / Development Journey"
          title="The work moved from research gap to deployable validation."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          {journey.map(([number, title, detail], index) => (
            <motion.div
              key={title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.04 }}
              className="group relative overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.025] p-5 transition hover:-translate-y-1 hover:border-emerald-300/18 hover:bg-white/[0.04]"
            >
              <div className="flex gap-5">
                <span className="font-mono text-xs text-emerald-200/55">{number}</span>
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-white/90">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/35">{detail}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="performance" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="07 / Model Performance"
          title="A compact analytics view of the fraud engine."
          description="At the optimized 0.15 threshold, the hybrid XGBoost model achieves 0.86 fraud recall and 0.81 precision. The paper reports 0.97 ROC-AUC and emphasizes reduced false negatives compared with baseline models."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {metrics.map(([value, label, detail], index) => (
            <MetricCard key={label} value={value} label={label} detail={detail} index={index} />
          ))}
        </div>
        <motion.div {...fadeUp} className="mt-6 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          <ImageFrame
            src={`${imageBase}/performance.png`}
            title="Performance"
            caption="A reserved frame for the paper's model-performance visual and threshold-aware evaluation results."
          />
          <ConfusionMatrix />
        </motion.div>
      </section>

      <section id="research" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="08 / Research Contributions"
          title="What makes the framework different."
          description="The paper positions the contribution as a unified answer to anomaly awareness, classification reliability, threshold optimization, interpretability, and deployment readiness."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {contributions.map((item, index) => (
            <motion.div
              key={item}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.05 }}
              className="glass-card flex gap-4 rounded-3xl p-5 sm:p-6"
            >
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-200/70" strokeWidth={1.5} />
              <p className="text-sm leading-7 text-white/45">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="visuals" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="09 / Research Visuals"
          title="Image-ready slots for the final figures."
          description="These frames point to the requested asset paths under /public/projects/hybrid-fraud-detection and stay polished even before the final images are added."
        />
        <div className="grid gap-5">
          {imagePanels.map((panel, index) => (
            <motion.div
              key={panel.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.05 }}
            >
              <ImageFrame {...panel} />
            </motion.div>
          ))}
        </div>
      </section>

      <section id="tech-stack" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="10 / Technology Stack"
          title="A practical machine learning research stack."
          description="The stack follows the paper's workflow: preprocessing and scaling, autoencoder anomaly scoring, XGBoost classification, threshold analysis, SHAP interpretation, and FastAPI + Streamlit validation."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {stack.map(([category, tools], index) => (
            <motion.div
              key={category as string}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.06 }}
              className="glass-card rounded-3xl p-6 sm:p-7"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-emerald-200">
                  {index === 0 ? <BrainCircuit className="size-4" /> : index === 1 ? <Database className="size-4" /> : index === 2 ? <LineChart className="size-4" /> : index === 3 ? <Workflow className="size-4" /> : <GitBranch className="size-4" />}
                </span>
                <h3 className="text-xl font-medium tracking-tight text-white">{category as string}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {(tools as string[]).map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-white/[0.07] bg-black/20 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white/35"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="learnings" className="section-shell border-t border-white/[0.06]">
        <SectionIntro
          eyebrow="11 / What I Learned"
          title="Hybrid ML systems are as much about operating points as model choice."
          description="The research made the production lesson clear: in fraud detection, accuracy is not the north star. Recall, precision control, explainability, and threshold behavior determine whether a model can be trusted."
        />
        <motion.div {...fadeUp} className="glass-card rounded-[2rem] p-6 sm:p-9">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              "Autoencoder reconstruction error becomes more useful when it is treated as a feature for supervised learning rather than a separate anomaly score.",
              "Imbalanced fraud data needs business-aware threshold selection; the paper's 0.15 threshold trades some precision for stronger fraud recall.",
              "SHAP turns a high-performing classifier into a reviewable system by showing how reconstruction error and transaction features influence each decision.",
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
            Final Outcome
          </p>
          <h2 className="mt-6 max-w-4xl text-balance text-4xl font-medium tracking-[-0.055em] text-white sm:text-6xl">
            A practical fraud detection framework that brings anomaly detection, supervised learning, threshold selection, and interpretability into one approach.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/40 sm:text-base">
            Experimental evaluation on the Kaggle Credit Card Fraud Detection dataset shows that the hybrid XGBoost model reaches 0.86 fraud recall and 0.81 precision at a 0.15 threshold, while SHAP explains how reconstruction error and transaction features influence individual predictions. The result is a scalable, interpretable fraud detection workflow aligned with real financial monitoring needs.
          </p>
          <Link href="/#projects" className="primary-button mt-9">
            Explore More Projects
            <ArrowRight className="size-4" />
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
