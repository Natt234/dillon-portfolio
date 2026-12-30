"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Instagram,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Code2,
  Wrench,
  FolderGit2,
  Sparkles,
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
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      delay: i * 0.06,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Tools", href: "#tools" },
];

function SocialIcon({ label }: { label: string }) {
  if (label === "GitHub") return <Github className="h-4 w-4" />;
  if (label === "LinkedIn") return <Linkedin className="h-4 w-4" />;
  return <Instagram className="h-4 w-4" />;
}

export default function PortfolioClient() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#090B14] text-slate-100">
      {/* Ambient Tech/AI Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/4 h-[420px] w-[420px] rounded-full bg-indigo-600/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 h-[380px] w-[380px] rounded-full bg-violet-600/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-sky-500/10 blur-[120px]" />
      </div>

      {/* Top Glass Navigation */}
      <header className="sticky top-0 z-30 border-b border-white/8 bg-[#090B14]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 text-xs font-bold text-white shadow-sm shadow-indigo-500/30">
              {profile.initials}
            </span>
            <span className="hidden sm:inline">{profile.shortName}</span>
          </a>

          <nav className="flex items-center gap-1 sm:gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-indigo-300 sm:text-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Main 2-Column Layout */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[330px_1fr] lg:gap-10">
          {/* LEFT SIDEBAR — Profile */}
          <motion.aside
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="lg:sticky lg:top-20 lg:self-start"
          >
            <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-xl shadow-black/25 backdrop-blur-md">
              {/* Avatar & Name */}
              <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-400 text-xl font-bold text-white shadow-lg shadow-indigo-500/25 ring-4 ring-indigo-500/20">
                  {profile.initials}
                </div>
                <div>
                  <h1 className="text-xl font-bold leading-snug tracking-tight text-white">
                    {profile.name}
                  </h1>
                  <p className="mt-1 bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-sm font-semibold text-transparent">
                    {profile.role}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-medium text-indigo-300">
                    <Sparkles className="h-3 w-3 text-indigo-400" />
                    {profile.track}
                  </span>
                </div>
              </div>

              {/* Bio */}
              <p className="mt-5 text-sm leading-relaxed text-slate-300/90">
                {profile.bio}
              </p>

              {/* Contact Info */}
              <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-xs">
                <a
                  href={`mailto:${profile.email}`}
                  className="group flex items-start gap-3 text-slate-300 transition-colors hover:text-indigo-300"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-slate-400 transition-colors group-hover:bg-indigo-500/20 group-hover:text-indigo-300">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] text-slate-500">Email</div>
                    <div className="truncate font-medium text-slate-200 group-hover:text-indigo-300">
                      {profile.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3 text-slate-300">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-slate-400">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <div className="text-[11px] text-slate-500">Phone</div>
                    <div className="font-medium text-slate-200">
                      {profile.phone}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-300">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-slate-400">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <div className="text-[11px] text-slate-500">Address</div>
                    <div className="font-medium text-slate-200">
                      {profile.address}
                    </div>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Socials
                </h2>
                <div className="mt-3 space-y-2.5">
                  {profile.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group -mx-1.5 flex items-center gap-3 rounded-lg p-1.5 transition-colors hover:bg-white/5"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/5 text-slate-300 transition-colors group-hover:bg-indigo-500/20 group-hover:text-indigo-300">
                        <SocialIcon label={social.label} />
                      </span>
                      <div className="min-w-0 text-xs">
                        <div className="text-[11px] text-slate-500">
                          {social.label}
                        </div>
                        <div className="truncate font-medium text-slate-200 underline decoration-white/20 underline-offset-2 group-hover:text-indigo-300 group-hover:decoration-indigo-400">
                          {social.handle}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Languages
                </h2>
                <div className="mt-3 space-y-2.5">
                  {profile.languages.map((lang) => (
                    <div key={lang.name} className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-[11px] font-bold text-indigo-300">
                        {lang.code}
                      </span>
                      <div className="text-xs">
                        <div className="font-semibold text-slate-200">
                          {lang.name}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {lang.level}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          {/* RIGHT MAIN CONTENT — Timeline Sections */}
          <main className="relative space-y-12 lg:pl-6">
            {/* Subtle vertical timeline rail (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 left-0 hidden w-px bg-gradient-to-b from-indigo-500/40 via-white/10 to-transparent lg:block"
            />

            {/* 1. LATEST PROJECTS */}
            <section id="projects" className="relative scroll-mt-24">
              <SectionHeader
                icon={<FolderGit2 className="h-4 w-4" />}
                title="Latest projects"
              />
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {projects.map((project, idx) => (
                  <motion.article
                    key={project.title}
                    custom={idx}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/40 hover:shadow-[0_0_28px_rgba(99,102,241,0.14)]"
                  >
                    <div>
                      {/* Visual Preview Banner */}
                      <div
                        className={`mb-4 flex h-28 items-end justify-between rounded-xl border border-white/10 bg-gradient-to-br ${project.accent} p-3.5`}
                      >
                        <span className="rounded-md border border-indigo-400/25 bg-[#090B14]/75 px-2.5 py-1 text-[11px] font-semibold text-indigo-300 backdrop-blur-sm">
                          {project.badge}
                        </span>
                        <span className="text-[11px] font-medium text-slate-300">
                          {project.role}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-white transition-colors group-hover:text-indigo-300">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/8 bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="mt-4 flex flex-col gap-1.5 border-t border-white/10 pt-3.5 text-xs">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-indigo-400 hover:text-indigo-300 hover:underline"
                        >
                          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">
                            {project.liveUrl.replace("https://", "")}
                          </span>
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-slate-400 hover:text-indigo-300 hover:underline"
                      >
                        <Github className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">
                          {project.githubUrl.replace("https://", "")}
                        </span>
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </section>

            {/* 2. ORGANIZATIONAL EXPERIENCE */}
            <section id="experience" className="relative scroll-mt-24">
              <SectionHeader
                icon={<Briefcase className="h-4 w-4" />}
                title="Organizational Experience"
              />
              <div className="mt-5 space-y-3">
                {experiences.map((exp, idx) => (
                  <motion.div
                    key={exp.organization}
                    custom={idx}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-md transition-colors hover:border-white/20 sm:grid-cols-[220px_1fr] sm:gap-6"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-medium text-slate-400">
                        <span>{exp.period}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-0.5">
                          <MapPin className="h-3 w-3 text-indigo-400" />
                          {exp.location}
                        </span>
                      </div>
                      <div className="mt-1.5 text-xs font-medium text-indigo-300/90">
                        {exp.role}
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-white">
                        {exp.organization}
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-300/90 sm:self-center">
                      {exp.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* 3. EDUCATION */}
            <section id="education" className="relative scroll-mt-24">
              <SectionHeader
                icon={<GraduationCap className="h-4 w-4" />}
                title="Education"
              />
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {educations.map((edu, idx) => (
                  <motion.div
                    key={edu.institution}
                    custom={idx}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-md transition-colors hover:border-white/20"
                  >
                    <div className="text-xs font-semibold text-indigo-400">
                      {edu.institution}
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-white">
                      {edu.degree}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span>{edu.period}</span>
                      {edu.highlight && (
                        <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                          {edu.highlight}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* 4. SKILLS */}
            <section id="skills" className="relative scroll-mt-24">
              <SectionHeader
                icon={<Code2 className="h-4 w-4" />}
                title="Skills"
              />
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className="mt-5 rounded-2xl border border-white/10 bg-slate-900/60 p-5 backdrop-blur-md"
              >
                {/* Legend */}
                <div className="mb-5 flex flex-wrap items-center gap-3 border-b border-white/10 pb-4 text-[11px] text-slate-400">
                  <span className="font-medium text-slate-500">Indicators:</span>
                  <span className="rounded-md border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 font-semibold text-indigo-300">
                    Frequently Used
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-medium text-slate-300">
                    Occasionally
                  </span>
                  <span className="rounded-md border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 font-medium text-sky-300">
                    Currently Exploring
                  </span>
                </div>

                <div className="space-y-6">
                  {skillGroups.map((group) => (
                    <div key={group.section}>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                        {group.section}
                      </h3>
                      <div className="mt-2.5 space-y-2.5">
                        {group.categories.map((cat) => (
                          <div
                            key={cat.label}
                            className="grid grid-cols-1 gap-1.5 sm:grid-cols-[120px_1fr] sm:items-center"
                          >
                            <span className="text-xs text-slate-500">
                              {cat.label}
                            </span>
                            <div className="flex flex-wrap gap-1.5">
                              {cat.items.map((item) => {
                                const style =
                                  item.level === "frequent"
                                    ? "border border-indigo-400/30 bg-indigo-500/15 text-indigo-200 font-semibold"
                                    : item.level === "exploring"
                                      ? "border border-sky-400/25 bg-sky-500/10 text-sky-300 font-medium"
                                      : "border border-white/10 bg-white/5 text-slate-300 font-medium";
                                return (
                                  <span
                                    key={item.name}
                                    className={`rounded-md px-2.5 py-1 text-xs ${style}`}
                                  >
                                    {item.name}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </section>

            {/* 5. TOOLS */}
            <section id="tools" className="relative scroll-mt-24">
              <SectionHeader
                icon={<Wrench className="h-4 w-4" />}
                title="Tools"
              />
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {tools.map((tool, idx) => (
                  <motion.div
                    key={tool.name}
                    custom={idx * 0.4}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={fadeUp}
                    className="rounded-xl border border-white/10 bg-slate-900/60 p-3.5 text-center backdrop-blur-md transition-all hover:border-indigo-400/40 hover:bg-slate-900/80"
                  >
                    <div className="text-xs font-semibold text-slate-100">
                      {tool.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-400">
                      {tool.category}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-white/10 pt-6 pb-4 text-center text-xs text-slate-500 sm:text-left">
              © {new Date().getFullYear()} {profile.name}. Built with Next.js,
              Tailwind CSS & Framer Motion.
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="flex items-center gap-3">
      {/* Timeline Dot (desktop) */}
      <span
        aria-hidden="true"
        className="absolute -left-[29px] hidden h-2.5 w-2.5 rounded-full bg-indigo-400 shadow-[0_0_10px_rgba(129,140,248,0.8)] ring-4 ring-indigo-500/20 lg:block"
      />
      <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-400/25 bg-indigo-500/15 text-indigo-400">
        {icon}
      </span>
      <h2 className="text-lg font-bold tracking-tight text-white">{title}</h2>
    </div>
  );
}
