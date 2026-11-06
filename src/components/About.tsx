import { GraduationCap, MapPin, Globe2, Heart, CheckCircle2 } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { about } from '@/data/portfolio';

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="About"
          title={
            <>
              A bit about <span className="gradient-text">me</span>
            </>
          }
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-8">
          {/* Narrative */}
          <Reveal className="glass rounded-3xl p-6 sm:p-8">
            <div className="space-y-4 text-base leading-relaxed text-white/70">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <InfoCard
                icon={<GraduationCap className="h-5 w-5" />}
                label="Education"
                value={about.educationSnippet}
              />
              <InfoCard
                icon={<MapPin className="h-5 w-5" />}
                label="Current Location"
                value={about.location.current}
              />
              <InfoCard
                icon={<Globe2 className="h-5 w-5" />}
                label="Origin"
                value={about.location.origin}
              />
              <InfoCard
                icon={<Heart className="h-5 w-5" />}
                label="Focus"
                value="Software Engineering & AI"
              />
            </div>
          </Reveal>

          {/* Strengths + interests */}
          <div className="flex flex-col gap-6">
            <Reveal delay={80} className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-white">Strengths</h3>
              <ul className="mt-4 space-y-4">
                {about.strengths.map((s) => (
                  <li key={s.title} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-400" />
                    <div>
                      <p className="text-sm font-semibold text-white">{s.title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-white/55">
                        {s.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={160} className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-white">Interests</h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {about.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full bg-white/5 px-3.5 py-1.5 text-sm text-white/70 ring-1 ring-white/10 transition-all duration-300 hover:bg-brand-500/15 hover:text-white hover:ring-brand-400/40"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/10">
      <div className="flex items-center gap-2 text-brand-300">
        {icon}
        <span className="text-xs font-medium uppercase tracking-wider text-white/45">
          {label}
        </span>
      </div>
      <p className="mt-2 text-sm font-medium leading-snug text-white/85">{value}</p>
    </div>
  );
}
