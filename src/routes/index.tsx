import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Majd Matar — Full-Stack Web Developer" },
      { name: "description", content: "Portfolio of Majd Matar: full-stack web developer crafting fast, accessible, scalable web products." },
      { property: "og:title", content: "Majd Matar — Full-Stack Web Developer" },
      { property: "og:description", content: "Selected work, skills and experience of Majd Matar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const stats = [
  { v: "6+", l: "Years shipping" },
  { v: "40+", l: "Projects delivered" },
  { v: "99", l: "Avg. Lighthouse" },
  { v: "12M", l: "Users served" },
];

const skills: { group: string; items: string[] }[] = [
  { group: "Frontend", items: ["TypeScript", "React", "Next.js", "TanStack", "Tailwind CSS", "Framer Motion"] },
  { group: "Backend", items: ["Node.js", "PostgreSQL", "GraphQL", "Redis", "tRPC", "Prisma"] },
  { group: "Infra", items: ["AWS", "Cloudflare Workers", "Docker", "CI/CD", "Vercel", "Terraform"] },
  { group: "Craft", items: ["Accessibility", "Web performance", "Design systems", "Testing", "DX tooling"] },
];

const projects = [
  { name: "Pulse Analytics", tag: "SaaS · 2025", desc: "Real-time product analytics dashboard streaming millions of events per day with sub-second queries.", stack: ["React", "ClickHouse", "WebSockets"] },
  { name: "Atlas Commerce", tag: "E-commerce · 2024", desc: "Headless storefront that cut load time by 63% and lifted conversion by 18%.", stack: ["Next.js", "Stripe", "Edge"] },
  { name: "Forma UI", tag: "Open source · 2024", desc: "Accessible component library with 2k+ GitHub stars, used by teams in 30 countries.", stack: ["TypeScript", "Radix", "Storybook"] },
  { name: "Relay Chat", tag: "Realtime · 2023", desc: "End-to-end encrypted team messaging with offline sync and presence.", stack: ["Node.js", "Postgres", "CRDTs"] },
];

const experience = [
  { when: "2023 — Now", role: "Senior Full-Stack Engineer", org: "Northwind Labs", note: "Lead a team of 5 building the core platform; migrated monolith to edge services." },
  { when: "2021 — 2023", role: "Frontend Engineer", org: "Brightpath", note: "Built the design system and drove Core Web Vitals into the green across 20 apps." },
  { when: "2019 — 2021", role: "Web Developer", org: "Freelance", note: "Delivered sites and web apps for startups and agencies." },
];

const nav = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Work", "#work"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
] as const;

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-sm text-primary">~/majd<span className="caret">_</span></a>
          <nav className="hidden gap-6 text-sm text-muted-foreground sm:flex">
            {nav.map(([l, h]) => (
              <a key={h} href={h} className="transition-colors hover:text-foreground">{l}</a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <div className="grid-bg absolute inset-0 opacity-60" />
          <div className="absolute left-1/2 top-0 h-[480px] w-[800px] -translate-x-1/2 rounded-full bg-glow blur-3xl" />
          <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-28">
            <p className="font-mono text-sm text-primary">&gt; hello, world — I'm</p>
            <h1 className="mt-4 text-6xl font-bold tracking-tight sm:text-8xl">Majd Matar</h1>
            <p className="mt-6 max-w-2xl text-xl text-muted-foreground">
              Full-stack web developer building <span className="text-foreground">fast</span>, <span className="text-foreground">accessible</span> and <span className="text-accent">delightful</span> products — from pixel to production.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#work" className="rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">View my work</a>
              <a href="#contact" className="rounded-md border border-border px-5 py-3 font-medium transition-colors hover:border-primary hover:text-primary">Get in touch</a>
            </div>
            <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.l} className="bg-card p-6">
                  <div className="text-3xl font-bold text-primary">{s.v}</div>
                  <div className="mt-1 font-mono text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Section id="about" n="01" title="About">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <p className="text-lg leading-relaxed text-muted-foreground">
              I turn complex problems into clean, maintainable software. I care about the details users feel — instant interactions, thoughtful motion, and interfaces that work for everyone. On the backend, I design systems that scale quietly and stay easy to change.
            </p>
            <pre className="overflow-x-auto rounded-lg border border-border bg-card p-5 font-mono text-sm leading-relaxed">
<span className="text-accent">const</span> majd = {"{"}{"\n"}  role: <span className="text-primary">"Full-Stack Dev"</span>,{"\n"}  focus: [<span className="text-primary">"DX"</span>, <span className="text-primary">"perf"</span>, <span className="text-primary">"a11y"</span>],{"\n"}  available: <span className="text-accent">true</span>,{"\n"}{"}"};
            </pre>
          </div>
        </Section>

        <Section id="skills" n="02" title="Skills">
          <div className="grid gap-4 sm:grid-cols-2">
            {skills.map((g) => (
              <div key={g.group} className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-mono text-sm text-primary">// {g.group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <span key={i} className="rounded-md bg-secondary px-3 py-1 text-sm">{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="work" n="03" title="Selected work">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.name} className="group rounded-lg border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary">
                <div className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{p.tag}</div>
                <h3 className="mt-3 text-2xl font-bold transition-colors group-hover:text-primary">{p.name} ↗</h3>
                <p className="mt-3 text-muted-foreground">{p.desc}</p>
                <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs text-accent">
                  {p.stack.map((s) => <span key={s}>#{s}</span>)}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" n="04" title="Experience">
          <ol className="relative border-l border-border">
            {experience.map((e) => (
              <li key={e.role} className="mb-10 ml-6">
                <span className="absolute -left-1.5 mt-2 h-3 w-3 rounded-full bg-primary" />
                <div className="font-mono text-xs text-muted-foreground">{e.when}</div>
                <h3 className="mt-1 text-xl font-bold">{e.role} <span className="text-primary">@ {e.org}</span></h3>
                <p className="mt-2 max-w-2xl text-muted-foreground">{e.note}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" n="05" title="Let's build something">
          <div className="rounded-lg border border-border bg-card p-10 text-center">
            <p className="mx-auto max-w-xl text-lg text-muted-foreground">Open to freelance projects and full-time roles. My inbox is always open.</p>
            <a href="mailto:hello@majdmatar.dev" className="mt-8 inline-block rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground">hello@majdmatar.dev</a>
            <div className="mt-8 flex justify-center gap-6 font-mono text-sm text-muted-foreground">
              <a href="https://github.com" className="hover:text-primary">GitHub</a>
              <a href="https://linkedin.com" className="hover:text-primary">LinkedIn</a>
              <a href="https://x.com" className="hover:text-primary">X</a>
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-border py-8 text-center font-mono text-xs text-muted-foreground">
        © 2026 Majd Matar · Built with care
      </footer>
    </div>
  );
}

function Section({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <h2 className="mb-10 flex items-center gap-4 text-3xl font-bold sm:text-4xl">
        <span className="font-mono text-base text-primary">{n}.</span>
        {title}
        <span className="h-px flex-1 bg-border" />
      </h2>
      {children}
    </section>
  );
}
