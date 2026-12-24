import type { Metadata } from "next";
import { CaseStudy } from "@/components/case-study";

export const metadata: Metadata = {
  title: "MERN Skill Sharing Platform — Jay Nakar",
  description:
    "A collaborative MERN platform for peer-led learning, discovery, real-time messaging, and rich user profiles.",
};

export default function SkillSharingPage() {
  return <CaseStudy id="skill" />;
}
