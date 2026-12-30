"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  Sparkles,
  Database,
  Layers,
  Cpu,
  GraduationCap,
  Award,
  Globe,
  Code2,
  Terminal,
  ChevronRight,
} from "lucide-react";
import {
  profile,
  projects,
  experiences,
  educations,
  skillGroups,
  tools,
} from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      delay: i * 0.08,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const navLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Contact", href: "#contact" },
];

type FilterType = "All" | "Data & AI" | "Interactive Web";

function getProjectCategory(title: string): "Data & AI" | "Interactive Web" {
  if (title.includes("Vinyl")) return "Interactive Web";
  return "Data & AI";
}

function ProjectVisual({ title }: { title: string }) {
  if (title.includes("Vinyl")) {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-violet-950/80 via-[#121026] to-indigo-950/80">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.22),transparent_65%)]" />
        {/* Stylized 3D Vinyl Record Motif */}
        <div className="relative flex items-center gap-3">
          <div className="h-24 w-24 rounded-full border border-violet-400/30 bg-gradient-to-tr from-slate-950 via-slate-900 to-violet-900/50 p-3 shadow-2xl shadow-violet-500/20 transition-transform duration-500 group-hover:rotate-45">
            <div className="flex h-full w-full items-center justify-center rounded-full border border-white/10">
              <div className="h-6 w-6 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 ring-4 ring-violet-500/20" />
            </div>
          </div>
          <div className="space-y-1.5 text-left">
            <div className="h-2 w-16 rounded-full bg-violet-400/40" />
            <div className="h-2 w-11 rounded-full bg-white/15" />
            <div className="mt-2 inline-flex items-center gap-1 rounded-md border border-violet-400/30 bg-violet-500/15 px-2 py-0.5 text-[10px] font-medium text-violet-200">
              <Layers className="h-3 w-3" /> WebGL · Three.js
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (title.includes("PCA")) {
    return (
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-sky-950/80 via-[#0d1526] to-indigo-950/80">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(56,189,248,0.2),transparent_60%)]" />
        {/* Stylized Cluster Nodes Motif */}
        <div className="relative flex items-center gap-5">
          <div className="grid grid-cols-3 gap-2">
            {[1, 0.4, 0.8, 0.5, 1, 0.3, 0.7, 0.9, 0.6].map((op, i) => (
              <span
                key={i}
                style={{ opacity: op }}
                className={`h-3.5 w-3.5 rounded-full ${
                  i % 3 === 0
                    ? "bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.7)]"
                    : i % 3 === 1
                      ? "bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.7)]"
                      : "bg-violet-400"
                }`}
              />
            ))}
          </div>
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1 rounded-md border border-sky-400/30 bg-sky-500/15 px-2 py-0.5 text-[10px] font-medium text-sky-200">
              <Cpu className="h-3 w-3" /> Unsupervised ML
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              PCA → Fuzzy C-Means
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-indigo-950/80 via-[#101428] to-blue-950/80">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(99,102,241,0.22),transparent_60%)]" />
      {/* Stylized KNN Recommendation Motif */}
      <div className="relative flex items-center gap-4">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-indigo-400/30 bg-indigo-500/15 shadow-lg shadow-indigo-500/10">
          <Database className="h-9 w-9 text-indigo-300" />
        </div>
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1 rounded-md border border-indigo-400/30 bg-indigo-500/15 px-2 py-0.5 text-[10px] font-medium text-indigo-200">
            <Sparkles className="h-3 w-3" /> K-Nearest Neighbors
          </div>
          <div className="text-[11px] font-mono text-slate-400">
            Jabodetabek &amp; Bandung
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioClient() {
  const [filter, setFilter] = useState<FilterType>("All");

  const filteredProjects = projects.filter((p) => {
    if (filter === "All") return true;
    return getProjectCategory(p.title) === filter;
  });

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#070911] text-slate-100">
      {/* Subtle Tech Grid + Ambient Glow Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[140px]" />
        <div className="absolute top-[45%] -left-32 h-[420px] w-[420px] rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-sky-500/12 blur-[130px]" />
      </div>

      {/* Floating Pill Navbar */}
      <header className="fixed top-4 right-0 left-0 z-40 px-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between rounded-full border border-white/10 bg-[#0B0E1A]/80 px-4 py-2 shadow-2xl shadow-black/40 backdrop-blur-xl">
          <a
            href="#"
            className="flex items-center gap-2 text-sm font-bold tracking-tight text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-400 text-[11px] font-extrabold text-white">
              {profile.initials}
            </span>
            <span className="hidden sm:inline">{profile.shortName}</span>
          </a>

          <nav className="flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/8 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={`mailto:${profile.email}`}
            className="hidden items-center gap-1 rounded-full bg-indigo-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm shadow-indigo-500/30 transition-all hover:bg-indigo-400 sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
        {/* ================= HERO SECTION ================= */}
        <section className="relative py-12 sm:py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-400" />
              </span>
              Informatics @ Udayana University · {profile.track}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl sm:leading-[1.08]">
              Turning complex datasets into{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
                intuitive digital products.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Hi, I&apos;m{" "}
              <span className="font-semibold text-slate-200">
                {profile.name}
              </span>
              . I bridge{" "}
              <span className="text-slate-200">
                data analysis, recommendation systems, and Python
              </span>{" "}
              with{" "}
              <span className="text-slate-200">
                visual design &amp; interactive web engineering
              </span>
              .
            </p>

            {/* Hero CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:scale-[1.02] hover:shadow-indigo-500/40"
              >
                Explore Featured Work
                <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="https://github.com/Natt234"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/10"
              >
                <Github className="h-4 w-4" />
                GitHub @Natt234
              </a>
            </div>
          </motion.div>

          {/* Highlight Metrics Strip */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={2}
            variants={fadeUp}
            className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {[
              { label: "Current GPA", value: "3.89 / 4.00", sub: "Udayana Univ." },
              { label: "Specialization", value: "KDM Track", sub: "Data & Discovery" },
              { label: "Featured Builds", value: "3+ Projects", sub: "AI & 3D Web" },
              { label: "Based In", value: "Bali, ID", sub: "Open to Collab" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-center backdrop-blur-md"
              >
                <div className="text-lg font-bold text-white sm:text-xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-xs font-medium text-indigo-300">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500">
                  {stat.sub}
                </div>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ================= FEATURED WORK ================= */}
        <section id="work" className="scroll-mt-24 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                Selected Work
              </span>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured Projects
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="inline-flex self-start rounded-full border border-white/10 bg-slate-900/70 p-1 backdrop-blur-md">
              {(["All", "Data & AI", "Interactive Web"] as FilterType[]).map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      filter === tab
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {filter === tab && (
                      <motion.span
                        layoutId="activeFilter"
                        className="absolute inset-0 -z-10 rounded-full bg-indigo-500/80"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                      />
                    )}
                    {tab}
                  </button>
                )
              )}
            </div>
          </div>

          <motion.div
            layout
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.article
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/55 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:shadow-[0_12px_40px_rgba(99,102,241,0.15)]"
                >
                  <div>
                    <ProjectVisual title={project.title} />

                    <div className="mt-5 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                        {project.badge}
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">
                        {project.role}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-white transition-colors group-hover:text-indigo-300">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/8 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-400"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                    </a>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* ================= BENTO ABOUT & JOURNEY ================= */}
        <section id="about" className="scroll-mt-24 py-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Background
          </span>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            About &amp; Journey
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-6">
            {/* Bento 1: Philosophy / About */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-indigo-950/40 p-6 backdrop-blur-md md:col-span-4"
            >
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                <Sparkles className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                Where Knowledge Discovery Meets Interactive Design
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                {profile.bio}
              </p>
            </motion.div>

            {/* Bento 2: Location & Languages */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              variants={fadeUp}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md md:col-span-2"
            >
              <div>
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <Globe className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">
                  Location &amp; Languages
                </h3>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                  {profile.address}
                </p>
              </div>
              <div className="mt-5 space-y-2">
                {profile.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between rounded-xl border border-white/8 bg-white/5 px-3 py-2 text-xs"
                  >
                    <span className="font-semibold text-slate-200">
                      {lang.name}
                    </span>
                    <span className="text-[11px] text-indigo-300">
                      {lang.code === "ID" ? "Native (C2)" : "Working (B2)"}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Bento 3: Education */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md md:col-span-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                  <GraduationCap className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-white">Education</h3>
              </div>
              <div className="mt-5 space-y-4">
                {educations.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-xl border border-white/8 bg-white/[0.03] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-indigo-400">
                        {edu.institution}
                      </span>
                      {edu.highlight && (
                        <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                          {edu.highlight}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-sm font-bold text-white">
                      {edu.degree}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">
                      {edu.period}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Bento 4: Organizational Experience */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={3}
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md md:col-span-3"
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                  <Award className="h-4 w-4" />
                </span>
                <h3 className="text-base font-bold text-white">
                  Experience &amp; Activities
                </h3>
              </div>
              <div className="mt-5 space-y-4">
                {experiences.map((exp) => (
                  <div
                    key={exp.organization}
                    className="rounded-xl border border-white/8 bg-white/[0.03] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                      <span className="font-semibold text-indigo-300">
                        {exp.organization}
                      </span>
                      <span>
                        {exp.period} · {exp.location}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-semibold text-white">
                      {exp.role}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================= TECH STACK & TOOLS ================= */}
        <section id="stack" className="scroll-mt-24 py-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
            Capabilities
          </span>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Tech Stack &amp; Tools
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {skillGroups.map((group, idx) => (
              <motion.div
                key={group.section}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx}
                variants={fadeUp}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Code2 className="h-4 w-4 text-indigo-400" />
                  {group.section}
                </div>
                <div className="mt-4 space-y-4">
                  {group.categories.map((cat) => (
                    <div key={cat.label}>
                      <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        {cat.label}
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {cat.items.map((item) => {
                          const style =
                            item.level === "frequent"
                              ? "border-indigo-400/35 bg-indigo-500/15 text-indigo-200"
                              : item.level === "exploring"
                                ? "border-sky-400/30 bg-sky-500/10 text-sky-300"
                                : "border-white/10 bg-white/5 text-slate-300";
                          return (
                            <span
                              key={item.name}
                              className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${style}`}
                            >
                              {item.name}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tools Strip */}
          <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/50 p-6 backdrop-blur-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Terminal className="h-4 w-4 text-indigo-400" />
              Daily Tools &amp; Platforms
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <span
                  key={tool.name}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10"
                >
                  {tool.name}
                  <span className="text-[10px] text-slate-500">
                    · {tool.category}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CONTACT CTA ================= */}
        <section id="contact" className="scroll-mt-24 pt-16 pb-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative overflow-hidden rounded-3xl border border-indigo-400/25 bg-gradient-to-br from-indigo-950/70 via-slate-900/80 to-violet-950/70 p-8 text-center backdrop-blur-xl sm:p-14"
          >
            <div className="mx-auto max-w-xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-xs font-medium text-indigo-300">
                <Sparkles className="h-3.5 w-3.5" />
                Open for collaborations &amp; opportunities
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Let&apos;s build something impactful together.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Interested in data science, recommendation systems, or
                interactive web projects? Feel free to reach out anytime.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 shadow-lg transition-transform hover:scale-[1.02]"
                >
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                {profile.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/15"
                  >
                    {social.label === "GitHub" ? (
                      <Github className="h-3.5 w-3.5" />
                    ) : social.label === "LinkedIn" ? (
                      <Linkedin className="h-3.5 w-3.5" />
                    ) : (
                      <Instagram className="h-3.5 w-3.5" />
                    )}
                    {social.label}
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <footer className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
            <span>
              © {new Date().getFullYear()} {profile.name}
            </span>
            <span>Built with Next.js · Tailwind CSS · Framer Motion</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
