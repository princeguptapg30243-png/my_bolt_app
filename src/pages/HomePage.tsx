import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Code2, GraduationCap } from 'lucide-react';
import Hero from '@/components/Hero';
import Reveal from '@/components/Reveal';
import { profile, skillGroups, projects, education } from '@/data/portfolio';

export default function HomePage() {
  const topSkills = skillGroups
    .flatMap((g) => g.skills)
    .slice(0, 6);
  const featuredProjects = projects.slice(0, 2);
  const latestEdu = education[0];

  return (
    <>
      <Hero />

      {/* Teaser: quick intro */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal className="glass rounded-3xl p-7 sm:p-10">
            <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/60 ring-1 ring-white/10">
                  <Sparkles className="h-3.5 w-3.5 text-brand-300" />
                  Snapshot
                </div>
                <h2 className="text-balance font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
                  First-year CS student turning curiosity into{' '}
                  <span className="gradient-text">code</span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base">
                  {profile.shortIntro}
                </p>
                <Link
                  to="/about"
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 transition-colors hover:text-brand-200"
                >
                  More about me
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <StatCard icon={<Code2 className="h-5 w-5" />} value={`${skillGroups.flatMap((g) => g.skills).length}`} label="Skills & tools" />
                <StatCard icon={<GraduationCap className="h-5 w-5" />} value="1st Year" label="BE CSE" />
                <StatCard icon={<Sparkles className="h-5 w-5" />} value="2" label="Currently learning" />
                <StatCard icon={<Code2 className="h-5 w-5" />} value={`${projects.length}`} label="Projects" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Teaser: skills */}
      <section className="relative py-12">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-6 flex items-end justify-between">
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
              Skills at a glance
            </h3>
            <Link
              to="/skills"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/55 transition-colors hover:text-white"
            >
              View all
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <Reveal className="flex flex-wrap gap-2.5">
            {topSkills.map((s) => (
              <span
                key={s.name}
                className="rounded-xl bg-white/5 px-4 py-2 text-sm font-medium text-white/75 ring-1 ring-white/10"
              >
                {s.name}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Teaser: featured projects */}
      <section className="relative py-12">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-6 flex items-end justify-between">
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
              Featured projects
            </h3>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/55 transition-colors hover:text-white"
            >
              View all
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {featuredProjects.map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className="glass rounded-3xl p-6">
                <h4 className="font-display text-lg font-semibold text-white">{p.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.slice(0, 3).map((t) => (
                    <span
                      key={t}
                      className="rounded-lg bg-white/5 px-2.5 py-1 text-xs font-medium text-white/70 ring-1 ring-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Teaser: education */}
      <section className="relative py-12 pb-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="mb-6 flex items-end justify-between">
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
              Currently studying
            </h3>
            <Link
              to="/education"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-white/55 transition-colors hover:text-white"
            >
              Full journey
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <Reveal className="glass rounded-3xl p-6 sm:p-7">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-300 ring-1 ring-white/10">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h4 className="font-display text-lg font-semibold text-white">
                  {latestEdu.institution}
                </h4>
                <p className="mt-1 text-sm font-medium text-brand-200">
                  {latestEdu.qualification}
                </p>
                <p className="mt-1 text-sm text-white/45">{latestEdu.period} · {latestEdu.location}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function StatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string;
  label: string;
}) {
  return (
    <div className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/10">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-brand-300">
        {icon}
      </span>
      <p className="mt-3 font-display text-xl font-semibold text-white">{value}</p>
      <p className="text-xs text-white/45">{label}</p>
    </div>
  );
}
