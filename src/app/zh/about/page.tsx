import { PrimaryPageNavigation } from "@/components/primary-page-navigation";
import type { Metadata } from "next";
import { AboutContent } from "@/components/home-content";

export const metadata: Metadata = {
  title: "关于我",
  description: "王兴恩（Derek Wang）的电话 Agent 评测、RAG 检索和后端开发经历，以及中英文简历下载。",
  alternates: { canonical: "/zh/about", languages: { en: "/about", "zh-CN": "/zh/about" } }
};

export default function AboutPage() { return <PrimaryPageNavigation locale="zh" current="about"><AboutContent locale="zh" /></PrimaryPageNavigation>; }
