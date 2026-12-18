import type { NextConfig } from "next";
import { projectDefinitions } from "./content/projects";
import { collectionSection, notePostSlugs } from "./lib/content-sections";

const deploymentId = [
  process.env.NEXT_DEPLOYMENT_ID,
  process.env.VERCEL_DEPLOYMENT_ID,
  process.env.VERCEL_GIT_COMMIT_SHA,
  process.env.GITHUB_SHA
].find((value) => value?.trim());

const nextConfig: NextConfig = {
  ...(deploymentId ? { deploymentId: deploymentId.trim() } : {}),
  distDir: process.env.NEXT_DIST_DIR || ".next",
  devIndicators: { position: "bottom-right" },
  async redirects() {
    const renamedMemoryPage = (suffix: string) => ({
      from: `/projects/personal-ai-workspace${suffix}`,
      to: `/projects/personal-memory${suffix}`
    });
    // Exact document paths keep existing course image URLs working unchanged.
    const movedPaths = [
      ...["", "/learning-and-memory", "/retry-lab", "/agent-handoff", "/updates"].map(renamedMemoryPage),
      { from: "/blog/from-url-to-webpage", to: "/notes/computer-network-fundamentals" },
      ...notePostSlugs.map(slug => ({ from: `/blog/${slug}`, to: `/notes/${slug}` })),
      ...projectDefinitions.filter(project => project.status !== "draft" && collectionSection(project.slug) === "notes").flatMap(project =>
        ["", "/updates", ...project.items.filter(item => item.status === "published").map(item => `/${item.slug}`)]
          .map(suffix => ({ from: `/projects/${project.slug}${suffix}`, to: `/notes/${project.slug}${suffix}` }))
      )
    ];
    const pages = ["", "/zh"].flatMap(prefix => movedPaths.map(({ from, to }) => ({
      source: `${prefix}${from}`, destination: `${prefix}${to}`, permanent: true
    })));
    // Raw demo URLs carry the locale inside the asset path.
    const assets = ["en/index.html", "zh/index.html", "lab.css", "lab.js"].map(file => {
      const { from, to } = renamedMemoryPage(`/retry-lab/${file}`);
      return { source: from, destination: to, permanent: true };
    });
    return [...pages, ...assets];
  },
  async headers() {
    const interactiveAssetHeaders = [
      { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
      { key: "X-Content-Type-Options", value: "nosniff" }
    ];
    return [
      {
        source: "/resumes/:file.pdf",
        headers: [
          { key: "Content-Disposition", value: "attachment" },
          { key: "X-Robots-Tag", value: "noindex, noarchive" }
        ]
      },
      {
        source: "/dev-test-uat-prod/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "sandbox allow-scripts; default-src 'none'; img-src data: blob: https:; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data: https:; connect-src 'none'; base-uri 'none'; form-action 'none'"
          },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" }
        ]
      },
      {
        source: "/private/:path*",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }
        ]
      },
      {
        source: "/projects/:project/source-atlas/:path*",
        headers: interactiveAssetHeaders
      },
      {
        source: "/projects/personal-memory/retry-lab/:path+",
        headers: interactiveAssetHeaders
      }
    ];
  },
  experimental: {
    devtoolSegmentExplorer: false,
    serverActions: {
      bodySizeLimit: "2mb"
    }
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.optimization = {
        ...config.optimization,
        chunkIds: "named"
      };
    }

    return config;
  }
};

export default nextConfig;
