import Link from "next/link";
import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { profile, projects, serviceCards, skills, testimonials } from "@/data/portfolio";
import { getGithubRepos } from "@/lib/github";

export const dynamic = "force-dynamic";

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="space-y-2">
      <p className="text-xs uppercase tracking-[0.25em] text-[#f97316]">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
    </div>
  );
}

export default async function Home() {
  const githubRepos = await getGithubRepos("Abhijeet-KC");
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: "https://abhijeetkc.com.np",
    sameAs: [profile.social.linkedin, profile.social.github, profile.social.upwork],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kathmandu",
      addressCountry: "NP",
    },
  };

  return (
    <div className="relative overflow-x-clip bg-[#07070a]">
      <div className="pointer-events-none absolute left-0 top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-[#f97316]/30 blur-3xl" />
      <div className="pointer-events-none absolute right-[-8rem] top-[24rem] h-[24rem] w-[24rem] rounded-full bg-[#22d3ee]/20 blur-3xl" />

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-20 pt-10 md:px-10 md:pt-14">
        <header className="rounded-3xl border border-white/15 bg-gradient-to-b from-white/10 to-white/0 p-7 md:p-10">
          <nav className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm uppercase tracking-[0.25em] text-white/70">{profile.location}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:border-white/40 hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 transition hover:border-white/40 hover:text-white"
              >
                GitHub
              </a>
            </div>
          </nav>

          <div className="grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:items-end">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.35em] text-[#fdba74]">{profile.availability}</p>
              <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
                {profile.name}
              </h1>
              <p className="max-w-2xl text-xl text-white/80">{profile.role}</p>
              <p className="max-w-2xl text-base leading-7 text-white/70">{profile.tagline}</p>
            </div>

            <aside className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-black/30">
                <Image
                  src="/profile-v2.jpg"
                  alt="Portrait of Abhijeet KC"
                  width={700}
                  height={1200}
                  className="h-[430px] w-full object-cover object-center md:h-[500px]"
                  priority
                />
              </div>
              <div className="rounded-2xl border border-white/20 bg-black/30 p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-white/60">Why clients choose me</p>
                <p className="mt-4 text-sm leading-7 text-white/80">{profile.intro}</p>
              </div>
            </aside>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href={profile.social.upwork}
              target="_blank"
              rel="noreferrer"
              className="group col-span-full rounded-2xl border border-[#fdba74]/40 bg-[#fb923c]/10 p-5 transition hover:bg-[#fb923c]/20"
            >
              <p className="text-xs uppercase tracking-[0.25em] text-[#fdba74]">Preferred Hiring Channel</p>
              <p className="mt-2 text-xl font-semibold text-white">
                Book me on Upwork for the fastest kickoff
              </p>
              <p className="mt-2 text-sm text-white/80">
                See verified profile details, work history, and start a contract directly.
                <span className="ml-2 font-semibold text-[#fdba74] transition group-hover:text-white">
                  Open Upwork Profile
                </span>
              </p>
            </a>

            {serviceCards.map((service) => (
              <article key={service.title} className="rounded-2xl border border-white/15 bg-white/[0.03] p-5">
                <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/75">{service.description}</p>
              </article>
            ))}
          </div>
        </header>

        <section id="projects" className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Featured Work" title="Projects with practical outcomes" />
            <Link href="/projects" className="text-sm font-semibold text-[#fdba74] hover:text-white">
              See all projects
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <article key={project.slug} className="rounded-2xl border border-white/15 bg-white/[0.03] p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-[#fdba74]">{project.category}</p>
                <h3 className="mt-3 text-xl font-semibold text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/75">{project.summary}</p>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-5 inline-block text-sm font-semibold text-[#fdba74] transition hover:text-white"
                >
                  View case snapshot
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading eyebrow="Live Feed" title="Recently updated GitHub repositories" />
          <div className="grid gap-4 md:grid-cols-2">
            {githubRepos.length > 0 ? (
              githubRepos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-2xl border border-white/15 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-[#22d3ee]/70"
                >
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold text-white">{repo.name}</h3>
                    <span className="text-xs text-white/60">⭐ {repo.stargazers_count}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    {repo.description || "Repository details and source code."}
                  </p>
                  <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#67e8f9]">
                    {repo.language || "Codebase"}
                  </p>
                </a>
              ))
            ) : (
              <p className="rounded-2xl border border-white/20 bg-white/[0.03] p-6 text-sm text-white/75">
                GitHub API is temporarily unavailable. The rest of the portfolio is fully operational.
              </p>
            )}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading eyebrow="Skill Set" title="Core stack and focus areas" />
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/20 bg-white/[0.04] px-4 py-2 text-sm text-white/85"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading eyebrow="What people notice" title="Delivery style in one line" />
          <div className="grid gap-4 md:grid-cols-2">
            {testimonials.map((entry) => (
              <blockquote key={entry.quote} className="rounded-2xl border border-white/15 bg-white/[0.03] p-6">
                <p className="text-base leading-7 text-white/85">&quot;{entry.quote}&quot;</p>
                <cite className="mt-4 block text-xs uppercase tracking-[0.2em] text-[#fdba74] not-italic">
                  {entry.source}
                </cite>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="contact" className="grid gap-8 rounded-3xl border border-white/20 bg-white/[0.04] p-6 md:grid-cols-[1fr_1.1fr] md:p-10">
          <div>
            <SectionHeading eyebrow="Let us build" title="Tell me your target and timeline" />
            <p className="mt-5 text-sm leading-7 text-white/75">
              If you want to move fast, Upwork is the cleanest path to start. For collaboration discussions,
              you can also message me on LinkedIn.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={profile.social.upwork}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[#f97316] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#fb923c]"
              >
                Hire on Upwork
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/60"
              >
                Message on LinkedIn
              </a>
              <Link
                href="/demo/leads"
                className="rounded-full border border-emerald-400/50 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:border-emerald-300"
              >
                Open DB Demo
              </Link>
            </div>
          </div>

          <ContactForm />
        </section>
      </main>
      <script
        type="application/ld+json"
        // This schema helps search engines understand profile ownership.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
    </div>
  );
}
