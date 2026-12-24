import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";

export const metadata: Metadata = {
  title: "Casa di Arté — Jay Nakar",
  description:
    "A connected artisan marketplace: storefront creation, discovery, seller operations, cart, checkout, and admin management.",
};

export default function CasaDiArtePage() {
  return <CaseStudy id="casa" />;
}
