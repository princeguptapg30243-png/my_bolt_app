import { ArrowDown, FileText, Github, Linkedin, MapPin, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { profile } from '@/data/portfolio';

export default function Hero() {
  const navigate = useNavigate();
  const goTo = (path: string) => navigate(path);

  return (
    <section id="home" className="relative flex min-h-screen items-center pt-28 pb-16">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left: copy */}
        <div className="flex flex-col items-start">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-white/5 px-3.5 py-1.5 text-xs font-medium text-white/70 ring-1 ring-white/10 [animation-delay:80ms]">
            <Sparkles className="h-3.5 w-3.5 text-brand-300" />
            Open to learning, internships & collaboration
          </div>

          <h1
            className="animate-fade-up mt-6 text-balance font-display text-4xl font-semibold leading-[1.05] text-white sm:text-5xl md:text-6xl lg:text-7xl [animation-delay:140ms]"
          >
            Hi, I'm <span className="gradient-text">Prince Gupta</span>
          </h1>

          <p
            className="animate-fade-up mt-5 max-w-xl text-pretty text-base leading-relaxed text-white/65 sm:text-lg [animation-delay:220ms]"
          >
            {profile.shortIntro}
          </p>

          <p
            className="animate-fade-up mt-3 inline-flex items-center gap-2 font-mono text-sm text-white/45 [animation-delay:280ms]"
          >
            <span className="text-brand-400">$</span> {profile.tagline}
          </p>

          {/* Location */}
          <div
            className="animate-fade-up mt-5 inline-flex items-center gap-2 text-sm text-white/50 [animation-delay:340ms]"
          >
            <MapPin className="h-4 w-4 text-accent-400" />
            {profile.location}
          </div>

          {/* Buttons */}
          <div
            className="animate-fade-up mt-8 flex flex-wrap items-center gap-3 [animation-delay:420ms]"
          >
            <button
              onClick={() => goTo('/projects')}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-brand transition-all duration-300 hover:scale-[1.03] active:scale-100"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              View Projects
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-6 py-3.5 text-sm font-semibold text-white ring-1 ring-white/10 backdrop-blur transition-all duration-300 hover:bg-white/10 hover:ring-brand-400/40"
            >
              <FileText className="h-4 w-4" />
              Resume
            </a>
          </div>

          {/* Socials */}
          <div
            className="animate-fade-up mt-8 flex items-center gap-3 [animation-delay:520ms]"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white/60 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white/60 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-sm font-medium text-white/50 transition-colors hover:text-white"
            >
              {profile.email}
            </a>
          </div>
        </div>

        {/* Right: profile visual */}
        <div className="animate-fade-up relative mx-auto w-full max-w-sm [animation-delay:360ms] lg:max-w-none">
          <div className="relative aspect-square">
            {/* Rotating ring */}
            <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-white/10" />
            <div className="absolute inset-4 animate-spin-slow [animation-direction:reverse] rounded-full border border-white/5" />

            {/* Glow */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-brand-500/30 to-accent-500/20 blur-2xl" />

            {/* Image frame */}
            <div className="absolute inset-10 overflow-hidden rounded-full glass-strong p-1.5">
              <img
                src={profile.profileImage}
                alt="Prince Gupta"
                className="h-full w-full rounded-full object-cover opacity-80 transition-all duration-700 hover:scale-105 hover:opacity-100"
                loading="eager"
              />
            </div>

            {/* Floating chips */}
            <div className="absolute -left-2 top-1/4 animate-float rounded-xl glass-strong px-3.5 py-2 text-xs font-medium text-white shadow-glow-brand">
              <span className="gradient-text font-semibold">C</span>
              <span className="ml-1 text-white/50">Python</span>
            </div>
            <div className="absolute -right-1 top-1/2 animate-float [animation-delay:2s] rounded-xl glass-strong px-3.5 py-2 text-xs font-medium text-white shadow-glow-accent">
              <span className="text-accent-400">Web</span>
              <span className="ml-1 text-white/50">Dev</span>
            </div>
            <div className="absolute bottom-1/4 left-1/4 animate-float [animation-delay:1s] rounded-xl glass-strong px-3.5 py-2 text-xs font-medium text-white">
              <span className="text-white/50">Learning</span>
              <span className="ml-1 text-emerald-400">DSA · AI</span>
            </div>

            {/* Orbiting dot */}
            <div className="absolute inset-0 animate-spin-slow">
              <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-brand-400 shadow-glow-brand" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => goTo('/about')}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 transition-colors hover:text-white/70 sm:flex"
        aria-label="Go to About"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-2 w-1 animate-bounce rounded-full bg-white/60" />
        </span>
      </button>
    </section>
  );
}
