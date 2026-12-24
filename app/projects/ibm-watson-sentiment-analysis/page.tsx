import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";

export const metadata: Metadata = {
  title: "IBM Watson Sentiment Analysis — Jay Nakar",
  description:
    "Turning unstructured customer feedback into clear sentiment insights with IBM Watson Natural Language Understanding and cloud APIs.",
};

export default function WatsonSentimentPage() {
  return <CaseStudy id="watson" />;
}
