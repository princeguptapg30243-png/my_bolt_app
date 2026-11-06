import {
  Cpu,
  Globe,
  Database,
  Rocket,
  type LucideIcon,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { skillGroups } from '@/data/portfolio';

const groupIcons: LucideIcon[] = [Cpu, Globe, Database, Rocket];

const statusStyles: Record<string, string> = {
  Proficient: 'from-brand-400 to-brand-600 text-brand-200',
  Familiar: 'from-accent-400 to-accent-600 text-accent-400',
  Learning: 'from-emerald-400 to-emerald-600 text-emerald-300',
};

const statusDot: Record<string, string> = {
  Proficient: 'bg-brand-400',
  Familiar: 'bg-accent-400',
  Learning: 'bg-emerald-400',
};

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Skills"
          title={
            <>
              Tools I'm building <span className="gradient-text">with</span>
            </>
          }
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, i) => {
            const Icon = groupIcons[i] ?? Cpu;
            return (
              <Reveal key={group.title} delay={i * 90} className="group h-full">
                <div className="glass relative h-full overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1 hover:ring-brand-400/30">
                  {/* Hover glow */}
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand-500/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-brand-300 ring-1 ring-white/10 transition-colors duration-500 group-hover:text-brand-200">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium ${
                        statusStyles[group.status]
                      } ring-1 ring-white/10`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${statusDot[group.status]}`} />
                      {group.status}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-base font-semibold text-white">
                    {group.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="rounded-lg bg-white/[0.04] px-3 py-1.5 text-sm font-medium text-white/75 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/10 hover:text-white"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Note: no invented proficiency ratings */}
        <Reveal delay={120} className="mx-auto mt-8 max-w-2xl text-center">
          <p className="text-sm text-white/40">
            Skill levels reflect honest self-assessment as a first-year student —
            always improving.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
