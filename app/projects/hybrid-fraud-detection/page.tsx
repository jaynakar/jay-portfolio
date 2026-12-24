import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";

export const metadata: Metadata = {
  title: "Hybrid Fraud Detection Framework — Jay Nakar",
  description:
    "An explainable hybrid fraud detection framework combining autoencoder reconstruction error, XGBoost classification, threshold optimization, and SHAP.",
};

export default function HybridFraudDetectionPage() {
  return <CaseStudy id="fraud" />;
}
