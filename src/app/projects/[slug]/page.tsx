import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/portfolio";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} Case Snapshot`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 pb-20 pt-14 md:px-10">
      <Link href="/projects" className="text-sm font-semibold text-[#fdba74] hover:text-white">
        Back to projects
      </Link>

      <header className="mt-6 rounded-3xl border border-white/20 bg-white/[0.03] p-7 md:p-10">
        <p className="text-xs uppercase tracking-[0.2em] text-[#fdba74]">{project.category}</p>
        <h1 className="mt-3 text-4xl font-semibold text-white">{project.title}</h1>
        <p className="mt-4 text-base leading-8 text-white/80">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/75">
              {item}
            </span>
          ))}
        </div>
      </header>

      <section className="mt-8 rounded-3xl border border-white/20 bg-white/[0.03] p-7 md:p-10">
        <h2 className="text-2xl font-semibold text-white">Highlights</h2>
        <ul className="mt-4 space-y-3 text-sm leading-7 text-white/80">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">
              {highlight}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.projectUrl ? (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#f97316] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#fb923c]"
            >
              Live / Project Link
            </a>
          ) : null}
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/60"
            >
              View Repository
            </a>
          ) : null}
        </div>
      </section>
    </main>
  );
}
