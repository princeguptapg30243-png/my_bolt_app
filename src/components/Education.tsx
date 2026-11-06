import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { education } from '@/data/portfolio';

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Education"
          title={
            <>
              My <span className="gradient-text">academic journey</span>
            </>
          }
        />

        <div className="relative mt-14">
          {/* Vertical line */}
          <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-brand-400/60 via-white/10 to-transparent sm:left-1/2 sm:-translate-x-1/2" />

          <ol className="space-y-10 sm:space-y-14">
            {education.map((item, i) => {
              const onRight = i % 2 === 1;
              return (
                <Reveal as="li" key={item.institution} delay={i * 80}>
                  <div
                    className={`relative pl-12 sm:pl-0 ${
                      onRight ? 'sm:pr-1/2' : 'sm:pl-1/2 sm:text-right'
                    }`}
                  >
                    {/* Node */}
                    <span
                      className={`absolute left-0 top-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-ink-800 ring-1 ring-white/10 sm:left-1/2 sm:-translate-x-1/2 ${
                        onRight ? 'sm:left-1/2' : 'sm:left-1/2'
                      }`}
                    >
                      <span className="absolute inset-0 animate-border-glow rounded-full bg-brand-500/30 blur-md" />
                      <GraduationCap className="relative h-4 w-4 text-brand-300" />
                    </span>

                    {/* Card */}
                    <div className="glass rounded-2xl p-5 sm:p-6">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          onRight ? '' : 'sm:justify-end'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-white/60 ring-1 ring-white/10">
                          <Calendar className="h-3 w-3" />
                          {item.period}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                        {item.institution}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-brand-200">
                        {item.qualification}
                      </p>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/45">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-white/60">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
