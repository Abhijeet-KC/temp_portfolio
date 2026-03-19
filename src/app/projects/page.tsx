import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: "Project snapshots and technical highlights from Abhijeet KC.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 pb-20 pt-14 md:px-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-4xl font-semibold text-white">Projects</h1>
        <Link href="/" className="text-sm font-semibold text-[#fdba74] hover:text-white">
          Back to home
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.slug} className="rounded-2xl border border-white/15 bg-white/[0.03] p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#fdba74]">{project.category}</p>
            <h2 className="mt-3 text-2xl font-semibold text-white">{project.title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/75">{project.summary}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span key={item} className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/75">
                  {item}
                </span>
              ))}
            </div>
            <Link
              href={`/projects/${project.slug}`}
              className="mt-5 inline-block text-sm font-semibold text-[#fdba74] hover:text-white"
            >
              View details
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
