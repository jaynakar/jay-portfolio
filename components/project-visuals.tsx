import Image from "next/image";
import type { ProjectId } from "@/lib/portfolio-data";
import { Arrow, Cross } from "./ui";

export function FraudVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`fraud-visual${compact ? " fraud-visual--compact" : ""}`}
      aria-label="Fraud framework: 0.86 recall, 0.81 precision, and 0.15 selected threshold"
    >
      <div className="visual-topline">
        <span>
          <Cross /> HYBRID / FRAUD ENGINE
        </span>
        <span>
          MODEL 01 <i />
        </span>
      </div>
      <div className="fraud-visual__metrics">
        <div>
          <span>FRAUD RECALL</span>
          <strong>
            0.86<span>↗</span>
          </strong>
        </div>
        <div>
          <span>PRECISION</span>
          <strong>0.81</strong>
        </div>
        <div>
          <span>THRESHOLD</span>
          <strong>0.15</strong>
        </div>
      </div>
      <div className="fraud-chart">
        <div className="fraud-chart__label">
          <span>PRECISION / RECALL</span>
          <span>
            OPERATING POINT <i />
          </span>
        </div>
        <svg viewBox="0 0 520 150" fill="none" aria-hidden="true">
          <path
            d="M0 20h520M0 65h520M0 110h520M0 145h520M65 0v150M195 0v150M325 0v150M455 0v150"
            stroke="#ffffff"
            strokeOpacity=".06"
          />
          <path
            d="M35 34 170 58 300 88 485 119"
            stroke="#8e8b85"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />
          <path
            d="M35 97 170 86 300 72 485 48V145H35Z"
            fill="url(#chart-fill)"
          />
          <path
            d="M35 97 170 86 300 72 485 48"
            stroke="#ff713e"
            strokeWidth="2.5"
          />
          <path
            d="M300 0v150"
            stroke="#ff713e"
            strokeOpacity=".55"
            strokeDasharray="3 5"
          />
          <circle cx="300" cy="72" r="5" fill="#ff713e" />
          <circle cx="300" cy="72" r="11" stroke="#ff713e" strokeOpacity=".3" />
          <defs>
            <linearGradient
              id="chart-fill"
              x1="260"
              y1="40"
              x2="260"
              y2="145"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#ff713e" stopOpacity=".15" />
              <stop offset="1" stopColor="#ff713e" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
        <div className="fraud-chart__axis">
          <span>0.30</span>
          <span>0.20</span>
          <span className="is-selected">0.15</span>
          <span>0.10</span>
        </div>
      </div>
      <div className="visual-bottomline">
        <span>
          <i /> EXPLAINABLE BY DESIGN
        </span>
        <span>
          SHAP + XGBOOST <Arrow />
        </span>
      </div>
    </div>
  );
}

export function CasaVisual({ large = false }: { large?: boolean }) {
  return (
    <div className={`casa-visual${large ? " casa-visual--large" : ""}`}>
      <div className="casa-visual__label">
        <span>CASA DI ARTÉ</span>
        <span>
          THE ART OF COMMERCE <Arrow />
        </span>
      </div>
      <div className="casa-visual__screen">
        <Image
          src="/projects/casa-di-arte/hero.webp"
          alt="Casa di Arté artisan marketplace homepage"
          width={1400}
          height={733}
          sizes="(max-width: 700px) 90vw, (max-width: 1100px) 50vw, 650px"
          priority={large}
        />
      </div>
      <div className="casa-visual__caption">
        <span>01 / DISCOVER</span>
        <span>02 / CREATE</span>
        <span>03 / CONNECT</span>
      </div>
    </div>
  );
}

export function SkillVisual() {
  return (
    <div className="skill-visual">
      <div className="visual-topline">
        <span>
          <Cross /> SKILL SHARE
        </span>
        <span>
          LEARN / CONNECT <Arrow />
        </span>
      </div>
      <Image
        src="/projects/skill-sharing/home.webp"
        alt="Skill Share learning platform homepage"
        width={1400}
        height={710}
        sizes="(max-width: 700px) 90vw, 550px"
      />
      <span className="skill-visual__tag">
        EVERYONE CAN TEACH. EVERYONE CAN LEARN.
      </span>
    </div>
  );
}

export function WatsonVisual() {
  const heights = [
    9, 19, 11, 34, 22, 48, 68, 32, 81, 43, 98, 65, 111, 74, 50, 87, 62, 38, 69,
    42, 22, 34, 14, 25, 8, 16, 6, 13, 4,
  ];
  return (
    <div className="watson-visual">
      <div className="visual-topline">
        <span>
          <Cross /> WATSON / NLU
        </span>
        <span>
          TEXT → MEANING <Arrow />
        </span>
      </div>
      <div className="watson-wave" aria-hidden="true">
        {heights.map((height, index) => (
          <i
            key={index}
            style={{
              height: `${height}px`,
              animationDelay: `${index * 0.07}s`,
            }}
          />
        ))}
      </div>
      <div className="watson-visual__classes">
        <span>
          <i /> POSITIVE
        </span>
        <span>
          <i /> NEUTRAL
        </span>
        <span>
          <i /> NEGATIVE
        </span>
      </div>
      <div className="watson-visual__caption">
        <span>03 SENTIMENT CLASSES</span>
        <span>IBM WATSON</span>
      </div>
    </div>
  );
}

export function ProjectVisual({
  id,
  large = false,
}: {
  id: ProjectId;
  large?: boolean;
}) {
  if (id === "fraud") return <FraudVisual />;
  if (id === "casa") return <CasaVisual large={large} />;
  if (id === "skill") return <SkillVisual />;
  return <WatsonVisual />;
}
