import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { projects, type Project } from '@/data/portfolio';

const accentMap: Record<Project['accent'], { ring: string; glow: string; chip: string; bar: string }> = {
  brand: {
    ring: 'hover:ring-brand-400/40',
    glow: 'group-hover:bg-brand-500/20',
    chip: 'from-brand-500/20 to-brand-500/0 text-brand-200',
    bar: 'from-brand-400 to-brand-600',
  },
  accent: {
    ring: 'hover:ring-accent-400/40',
    glow: 'group-hover:bg-accent-500/20',
    chip: 'from-accent-500/20 to-accent-500/0 text-accent-400',
    bar: 'from-accent-400 to-accent-600',
  },
  emerald: {
    ring: 'hover:ring-emerald-400/40',
    glow: 'group-hover:bg-emerald-500/20',
    chip: 'from-emerald-500/20 to-emerald-500/0 text-emerald-300',
    bar: 'from-emerald-400 to-emerald-600',
  },
};

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Projects"
          title={
            <>
              Things I've <span className="gradient-text">built</span>
            </>
          }
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project, i) => {
            const a = accentMap[project.accent];
            return (
              <Reveal key={project.title} delay={(i % 2) * 90} className="h-full">
                <article
                  className={`group glass relative flex h-full flex-col overflow-hidden rounded-3xl p-6 ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1.5 ${a.ring} sm:p-7`}
                >
                  {/* Hover glow */}
                  <div
                    className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full ${a.glow} opacity-0 blur-3xl transition-opacity duration-500`}
                  />

                  {/* Top accent bar */}
                  <div
                    className={`mb-5 h-1 w-12 rounded-full bg-gradient-to-r ${a.bar} transition-all duration-500 group-hover:w-20`}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold leading-snug text-white">
                      {project.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-white/30 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/70" />
                  </div>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/60">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-lg bg-gradient-to-r ${a.chip} px-2.5 py-1 text-xs font-medium ring-1 ring-white/10`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live Demo
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white/25">
                        <ExternalLink className="h-4 w-4" />
                        Demo soon
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
