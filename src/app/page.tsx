"use client";

import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  Database,
  ExternalLink,
  Github,
  GraduationCap,
  Mail,
  Radar,
  Workflow,
} from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import data from "../components/lib/data.json";

const navItems = [
  { id: "home", label: "HOME" },
  { id: "services", label: "SERVICES" },
  { id: "inventory", label: "INVENTORY" },
  { id: "projects", label: "PROJECTS" },
  { id: "experience", label: "JOURNEY" },
  { id: "education", label: "EDUCATION" },
  { id: "contact", label: "CONTACT" },
];

const services = [
  {
    icon: <Code2 size={16} />,
    code: "WD_01",
    title: "Web Development",
    text: "Modern, scalable interfaces and full-stack product architecture with strong performance patterns.",
  },
  {
    icon: <Database size={16} />,
    code: "DB_03",
    title: "Data and API Systems",
    text: "Robust API design, clean data flow, and production-ready backend integration for real products.",
  },
  {
    icon: <Workflow size={16} />,
    code: "DX_04",
    title: "Delivery and Optimization",
    text: "Deployment workflows, quality checks, and speed optimization that keep applications stable at scale.",
  },
];

function gotoSection(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 35,
    mass: 0.2,
  });

  return (
    <main className="relative isolate min-h-screen overflow-x-clip text-zinc-100 selection:bg-cyan-400/25">
      <AnimatedBackground />

      <div className="pointer-events-none fixed inset-0 z-0 grid-overlay" />
      <div className="pointer-events-none fixed inset-0 z-0 noise-overlay" />
      <div className="pointer-events-none fixed inset-0 z-0 scanline-overlay" />
      <motion.div
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-cyan-400"
        style={{ scaleX }}
      />

      <header className="sticky top-0 z-40 border-b border-cyan-300/15 bg-black/45 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6">
          <button
            onClick={() => gotoSection("home")}
            className="terminal-label text-left text-xs text-cyan-300 transition hover:text-cyan-100">
            Dev_Alamin
          </button>
          <nav className="flex w-full gap-4 overflow-x-auto md:w-auto md:gap-6">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => gotoSection(item.id)}
                className="terminal-label shrink-0 text-[11px] text-zinc-300 transition hover:text-cyan-200">
                {String(index + 1).padStart(2, "0")} {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <section
        id="home"
        className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 md:px-6 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="section-frame panel-shadow relative overflow-hidden rounded-3xl p-6 md:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl" />
          <div className="grid gap-8 lg:grid-cols-[1.55fr_1fr]">
            <div>
              <p className="terminal-label text-[11px] text-cyan-300">
                DIGITAL_ARCHITECT / ID: ARCH_09
              </p>
              <h1 className="mt-6 max-w-4xl text-4xl font-semibold uppercase tracking-[0.08em] text-zinc-100 md:text-7xl">
                {data.basics.name}
              </h1>
              <p className="terminal-label mt-5 max-w-3xl text-sm uppercase text-zinc-300">
                {data.basics.label}
              </p>
              <p className="mt-8 max-w-3xl text-base leading-relaxed text-zinc-300 md:text-lg">
                {data.basics.summary}
              </p>

              <div className="mt-10 flex flex-wrap gap-3">
                <button
                  onClick={() => gotoSection("projects")}
                  className="terminal-label rounded-md border border-cyan-300 bg-cyan-300 px-6 py-3 text-xs text-black transition hover:-translate-y-0.5">
                  EXPLORE_CORE
                </button>
                <a
                  href={`mailto:${data.basics.email}`}
                  className="terminal-label rounded-md border border-white/20 bg-white/5 px-6 py-3 text-xs text-zinc-100 transition hover:border-cyan-300/60 hover:text-cyan-200">
                  INITIATE_CONTACT
                </a>
              </div>
            </div>

            <div className="section-frame rounded-2xl p-5">
              <p className="terminal-label text-[10px] text-cyan-300">
                SYSTEM_READOUT
              </p>
              <div className="mt-4 space-y-3">
                {[...data.topSkills, data.basics.location].map(
                  (item, index) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-md border border-cyan-500/25 bg-cyan-500/10 px-3 py-2">
                      <span className="terminal-label text-[10px] text-cyan-100">
                        ID_{String(index).padStart(3, "0")}
                      </span>
                      <span className="text-sm text-zinc-200">{item}</span>
                    </div>
                  ),
                )}
              </div>
              <div className="mt-5 rounded-md border border-white/10 bg-black/20 px-3 py-2">
                <p className="terminal-label text-[10px] text-zinc-400">
                  SIGNAL_STATUS
                </p>
                <p className="mt-1 text-sm text-teal-300">STABLE / AVAILABLE</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-center gap-3 terminal-label text-xs text-cyan-300">
          CORE_SERVICES
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.article
              key={service.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08 }}
              className="section-frame panel-shadow rounded-2xl p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-cyan-300">
                  {service.icon}
                  <span className="terminal-label text-xs">{service.code}</span>
                </span>
                <span className="terminal-label text-[10px] text-zinc-400">
                  ACTIVE
                </span>
              </div>
              <h3 className="mt-4 text-xl uppercase tracking-wide text-zinc-100">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {service.text}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="inventory" className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-center gap-3 terminal-label text-xs text-cyan-300">
          TECH_INVENTORY
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {data.skills.map((group, index) => (
            <motion.article
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.06 }}
              className="section-frame panel-shadow rounded-2xl p-5">
              <p className="terminal-label text-xs text-cyan-300">
                {group.category.toUpperCase()}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={`${group.category}-${item}`}
                    className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 terminal-label text-[10px] text-cyan-100">
                    {item}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-center gap-3 terminal-label text-xs text-cyan-300">
          <BriefcaseBusiness size={16} /> EXPERIENCE_LOG
        </div>

        <div className="space-y-5">
          {data.experience.map((exp, index) => (
            <motion.article
              key={`${exp.company}-${index}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="section-frame panel-shadow rounded-2xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold uppercase tracking-wide text-zinc-100">
                    {exp.role}
                  </h3>
                  <p className="terminal-label mt-1 text-xs text-cyan-200">
                    {exp.company} / {exp.location || "REMOTE"}
                  </p>
                </div>
                <p className="terminal-label text-xs text-zinc-400">
                  {exp.dates}
                </p>
              </div>
              <ul className="mt-5 space-y-3">
                {exp.bullets.map((bullet, bulletIndex) => (
                  <li
                    key={bulletIndex}
                    className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-center gap-3 terminal-label text-xs text-cyan-300">
          <Radar size={16} /> DEPLOYMENT_HISTORY
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {data.projects.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.06 }}
              className="group section-frame panel-shadow rounded-2xl p-6">
              {project.image ? (
                <div className="relative mb-4 h-40 w-full overflow-hidden rounded-xl border border-cyan-500/20 bg-black/30">
                  <Image
                    src={project?.image}
                    alt={`${project.name} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              ) : null}

              <div className="mb-4 flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold uppercase tracking-wide text-zinc-100">
                  {project.name}
                </h3>
                <span className="terminal-label text-[10px] text-cyan-300">
                  NODE_{index + 1}
                </span>
              </div>

              <div className="mb-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={`${project.name}-${tech}`}
                    className="rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 terminal-label text-[10px] text-cyan-200">
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-3">
                {project.highlights.map((point, pointIndex) => (
                  <li
                    key={pointIndex}
                    className="text-sm leading-relaxed text-zinc-300">
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-center gap-5">
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="terminal-label inline-flex items-center gap-2 text-xs text-zinc-300 transition group-hover:text-zinc-100">
                  <Github size={15} /> CODE
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="terminal-label inline-flex items-center gap-2 text-xs text-cyan-300 transition hover:text-cyan-200">
                  <ExternalLink size={15} /> LIVE
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="education" className="mx-auto max-w-6xl px-4 py-14 md:px-6">
        <div className="mb-8 flex items-center gap-3 terminal-label text-xs text-cyan-300">
          <GraduationCap size={16} /> KNOWLEDGE_VAULT
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {data.education.map((edu, index) => (
            <motion.article
              key={`${edu.institution}-${index}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              className="section-frame panel-shadow rounded-2xl p-6">
              <h3 className="text-lg font-semibold uppercase tracking-wide text-zinc-100">
                {edu.degree}
              </h3>
              <p className="terminal-label mt-2 text-xs text-cyan-200">
                {edu.institution}
              </p>
              <p className="mt-2 text-sm text-zinc-300">{edu.location}</p>
              <p className="terminal-label mt-1 text-xs text-zinc-400">
                {edu.dates}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                {edu.coursework.join(" | ")}
              </p>
            </motion.article>
          ))}

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="section-frame panel-shadow rounded-2xl border-cyan-400/25 bg-cyan-500/5 p-6">
            <h3 className="text-lg font-semibold uppercase tracking-wide text-cyan-100">
              ACTIVE_LEARNING
            </h3>
            <div className="mt-4 space-y-3">
              {data.currentlyLearning.map((item) => (
                <div
                  key={item}
                  className="terminal-label rounded-md border border-cyan-400/20 bg-black/25 px-3 py-2 text-xs text-cyan-100">
                  {item}
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </section>

      <footer
        id="contact"
        className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 md:px-6">
        <div className="section-frame panel-shadow rounded-3xl p-8 text-center md:p-10">
          <p className="terminal-label text-[11px] text-cyan-300">
            COMMUNICATION_PROTOCOL
          </p>
          <h2 className="mt-5 text-3xl font-semibold uppercase tracking-[0.1em] text-zinc-100 md:text-5xl">
            Initiate Collaboration
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-zinc-300">
            {data.extra[1]}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${data.basics.email}`}
              className="terminal-label inline-flex items-center gap-2 rounded-md border border-cyan-300 bg-cyan-300 px-5 py-3 text-xs text-black transition hover:-translate-y-0.5">
              <Mail size={16} /> MAIL
            </a>
            <a
              href={data.basics.links[1].url}
              target="_blank"
              rel="noreferrer"
              className="terminal-label inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-xs text-zinc-100 transition hover:border-cyan-300/60">
              <Github size={16} /> GITHUB
            </a>
            <a
              href={data.basics.links[0].url}
              target="_blank"
              rel="noreferrer"
              className="terminal-label inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-xs text-zinc-100 transition hover:border-cyan-300/60">
              LINKEDIN
            </a>
          </div>

          <p className="terminal-label mt-8 text-[11px] text-zinc-500">
            SIGNAL_STATUS STABLE / {new Date().getFullYear()} /{" "}
            {data.basics.name.toUpperCase()}
          </p>
        </div>
      </footer>
    </main>
  );
}
