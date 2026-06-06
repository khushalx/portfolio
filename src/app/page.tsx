import {
  ArrowDownRight,
  ArrowUpRight,
  Mail,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { Navbar } from "@/components/navbar";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { SocialLink } from "@/components/social-link";
import { journey, projects, skillGroups } from "@/data/portfolio";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/khushalx",
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/khushaldangar/",
    icon: LinkedinIcon,
  },
  {
    label: "Email me",
    href: "mailto:khushaldangar29@gmail.com",
    icon: Mail,
  },
];

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />

      <section
        id="home"
        className="relative flex min-h-screen items-center pt-28 sm:pt-32"
      >
        <div className="hero-glow" aria-hidden="true" />
        <div className="page-shell relative grid items-center gap-14 pb-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="hero-enter">
            <div className="eyebrow">
              <span className="status-dot" />
              Incoming CS & AI student
            </div>

            <h1 className="mt-7 max-w-4xl text-[clamp(3.6rem,9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.075em] text-white">
              Khushal
              <span className="block text-[#8bf8d2]">Dangar.</span>
            </h1>

            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-zinc-300 sm:text-2xl">
              CS & AI student building useful products, AI tools, and
              internet-native projects.
            </p>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-500 sm:text-lg">
              I like turning ideas into real projects - from cultural platforms
              and CLI tools to astronomy products and AI-powered systems.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a className="button-primary" href="#projects">
                View projects
                <ArrowDownRight size={17} />
              </a>
              {socials.map((social) => (
                <SocialLink key={social.label} {...social} />
              ))}
            </div>
          </div>

          <div className="hero-enter hero-enter-delay hidden lg:block">
            <div className="signal-card">
              <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff745c]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#f5c451]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#70dbb8]" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                  builder.profile
                </span>
              </div>
              <div className="p-6">
                <div className="font-mono text-sm leading-7 text-zinc-500">
                  <p>
                    <span className="text-[#8bf8d2]">const</span>{" "}
                    <span className="text-zinc-300">khushal</span> = {"{"}
                  </p>
                  <p className="pl-5">
                    focus:{" "}
                    <span className="text-[#f3c969]">
                      &quot;CS + AI + products&quot;
                    </span>
                    ,
                  </p>
                  <p className="pl-5">
                    approach:{" "}
                    <span className="text-[#f3c969]">
                      &quot;learn by shipping&quot;
                    </span>
                    ,
                  </p>
                  <p className="pl-5">
                    status:{" "}
                    <span className="text-[#f3c969]">
                      &quot;building now&quot;
                    </span>
                  </p>
                  <p>{"}"}</p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="mini-panel">
                    <span>Current mode</span>
                    <strong>Build / learn</strong>
                  </div>
                  <div className="mini-panel">
                    <span>Based in</span>
                    <strong>India</strong>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#8bf8d2]/15 bg-[#8bf8d2]/5 p-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#8bf8d2]/10 text-[#8bf8d2]">
                    <Sparkles size={15} />
                  </span>
                  <p className="text-sm text-zinc-400">
                    Useful software over flashy demos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-space">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <SectionHeading
            label="01 / About"
            title="Curious by default. Builder by choice."
          />
          <div className="max-w-3xl">
            <p className="text-2xl leading-[1.5] tracking-[-0.025em] text-zinc-200 sm:text-3xl">
              I&apos;m focused on computer science, AI, and learning how good
              products actually get built - from the first rough idea to
              something people can use.
            </p>
            <div className="mt-8 grid gap-5 text-base leading-7 text-zinc-500 sm:grid-cols-2">
              <p>
                I enjoy practical software projects where design and engineering
                meet. That could be a polished web platform, a small automation
                tool, or an AI system that makes an everyday workflow better.
              </p>
              <p>
                I&apos;m still early in the journey, which is exactly what makes
                it exciting. I care about getting better, staying curious, and
                shipping work that teaches me something real.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section-space">
        <div className="page-shell">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              label="02 / Selected work"
              title="Ideas turned into working products."
            />
            <a
              className="group inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white"
              href="https://github.com/khushalx"
              target="_blank"
              rel="noreferrer"
            >
              More on GitHub
              <ArrowUpRight
                size={15}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section-space">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <SectionHeading
            label="03 / Toolkit"
            title="Tools I build and explore with."
          />
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="bg-[#0b0d0e] p-6 transition-colors duration-300 hover:bg-[#0f1212]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8bf8d2]">
                  {group.number}
                </span>
                <h3 className="mt-3 text-lg font-medium text-zinc-200">
                  {group.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span className="skill-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="journey" className="section-space">
        <div className="page-shell grid gap-12 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <SectionHeading
            label="04 / Journey"
            title="Learning in public, one project at a time."
          />
          <div className="relative">
            <div className="absolute bottom-5 left-[7px] top-5 w-px bg-white/10" />
            <div className="space-y-10">
              {journey.map((item) => (
                <article
                  key={item.title}
                  className="relative grid grid-cols-[16px_1fr] gap-5"
                >
                  <span className="relative z-10 mt-2 h-[15px] w-[15px] rounded-full border-4 border-[#080a0a] bg-[#8bf8d2]" />
                  <div className="border-b border-white/8 pb-9">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">
                      {item.stage}
                    </p>
                    <h3 className="mt-2 text-xl font-medium text-zinc-200">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-2xl leading-7 text-zinc-500">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section-space pb-10">
        <div className="page-shell">
          <div className="contact-panel relative overflow-hidden">
            <div className="contact-grid" aria-hidden="true" />
            <div className="relative z-10 max-w-3xl">
              <p className="section-label text-[#8bf8d2]">05 / Let&apos;s talk</p>
              <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.045em] text-white sm:text-6xl">
                Got an idea, internship opportunity, or project collaboration?
                <span className="text-zinc-500"> Let&apos;s connect.</span>
              </h2>
              <div className="mt-9 flex flex-wrap gap-3">
                {socials.map((social, index) => (
                  <SocialLink
                    key={social.label}
                    {...social}
                    primary={index === 2}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="page-shell py-8">
        <div className="flex flex-col gap-3 border-t border-white/8 pt-7 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>Designed and built by Khushal Dangar.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.15em]">
            Next.js / TypeScript / 2026
          </p>
        </div>
      </footer>
    </main>
  );
}
