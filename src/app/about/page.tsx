import { PrimaryPageNavigation } from "@/components/primary-page-navigation";
import type { Metadata } from "next";
import { AboutContent } from "@/components/home-content";

export const metadata: Metadata = {
  title: "About me",
  description: "Derek (Xingen) Wang on evaluating voice agents, building retrieval systems and backend engineering. Download a résumé in English or Chinese.",
  alternates: { canonical: "/about", languages: { en: "/about", "zh-CN": "/zh/about" } }
};

export default function AboutPage() { return <PrimaryPageNavigation locale="en" current="about"><AboutContent locale="en" /></PrimaryPageNavigation>; }
