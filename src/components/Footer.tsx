import { Github, Linkedin, Mail, ArrowUp, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile, navLinks } from '@/data/portfolio';

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative border-t border-white/10 py-12">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Link
              to="/"
              onClick={scrollTop}
              className="group inline-flex items-center gap-2.5"
              aria-label="Back to top"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white transition-transform duration-300 group-hover:scale-105">
                <Code2 className="h-5 w-5" />
              </span>
              <span className="font-display text-base font-semibold text-white">
                {profile.firstName}
                <span className="gradient-text">.dev</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-white/45">
              Computer Science student & aspiring developer. Always learning, always
              building.
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm text-white/55 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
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
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white/60 ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} {profile.name}. Built with React &
            Tailwind CSS.
          </p>
          <button
            onClick={scrollTop}
            className="group inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand-500/20">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
