import type { ReactNode } from 'react';
import Reveal from '@/components/Reveal';

type Props = {
  eyebrow: string;
  title: ReactNode;
  align?: 'left' | 'center';
};

export default function SectionHeading({ eyebrow, title, align = 'left' }: Props) {
  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/60 ring-1 ring-white/10 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-400 to-accent-400" />
        {eyebrow}
      </div>
      <h2 className="text-balance font-display text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}
