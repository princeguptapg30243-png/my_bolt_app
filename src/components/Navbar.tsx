import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Code2 } from 'lucide-react';
import { navLinks, profile } from '@/data/portfolio';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2.5' : 'py-4'
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 transition-all duration-500 sm:px-5 ${
          scrolled
            ? 'glass-strong py-2.5 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]'
            : 'py-3.5'
        } ${open ? 'rounded-b-none' : ''}`}
      >
        {/* Logo */}
        <Link to="/" className="group flex items-center gap-2.5" aria-label="Go home">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow-brand transition-transform duration-300 group-hover:scale-105">
            <Code2 className="h-5 w-5" />
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-white sm:text-base">
            {profile.firstName}
            <span className="gradient-text">.dev</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive(link.path) ? 'text-white' : 'text-white/60 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-px origin-center bg-gradient-to-r from-brand-400 to-accent-400 transition-transform duration-300 ${
                    isActive(link.path) ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden rounded-lg bg-white/5 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/10 transition-all duration-300 hover:bg-white/10 hover:ring-brand-400/40 md:block"
          >
            Get in touch
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-white/80 ring-1 ring-white/10 transition-colors hover:bg-white/5 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`mx-auto max-w-6xl overflow-hidden px-4 transition-all duration-500 md:hidden ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="glass-strong mt-0 rounded-b-2xl px-2 py-3">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`block w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-white/5 text-white'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="px-2 pt-2">
            <Link
              to="/contact"
              className="block w-full rounded-lg bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-3 text-center text-sm font-semibold text-white"
            >
              Get in touch
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
