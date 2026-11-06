import { useState, type FormEvent } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  MapPin,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { supabase } from '@/lib/supabase';
import { profile } from '@/data/portfolio';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMsg('Please fill in all fields.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase.from('contact_messages').insert({
      name,
      email,
      message,
    });

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong sending your message. Please try again.');
      return;
    }

    setStatus('success');
    form.reset();
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          eyebrow="Contact"
          align="center"
          title={
            <>
              Let's <span className="gradient-text">connect</span>
            </>
          }
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
          {/* Left: contact info */}
          <Reveal className="glass flex flex-col rounded-3xl p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-white">
              Reach out to me
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              Whether it's a project idea, an internship opportunity, or just to say
              hi — my inbox is always open.
            </p>

            <div className="mt-6 space-y-3">
              <ContactRow
                icon={<Mail className="h-5 w-5" />}
                label="Email"
                value={profile.email}
                href={`mailto:${profile.email}`}
              />
              <ContactRow
                icon={<Github className="h-5 w-5" />}
                label="GitHub"
                value="github.com/princegupta"
                href={profile.github}
              />
              <ContactRow
                icon={<Linkedin className="h-5 w-5" />}
                label="LinkedIn"
                value="linkedin.com/in/princegupta"
                href={profile.linkedin}
              />
              <ContactRow
                icon={<MapPin className="h-5 w-5" />}
                label="Location"
                value={profile.location}
              />
            </div>

            <div className="mt-auto pt-8">
              <div className="flex items-center gap-2 rounded-xl bg-white/[0.03] px-4 py-3 text-sm text-white/55 ring-1 ring-white/10">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Available for collaborations & internships
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={90} className="glass rounded-3xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" htmlFor="name">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    className="form-input"
                  />
                </Field>
                <Field label="Email" htmlFor="email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="form-input"
                  />
                </Field>
              </div>

              <Field label="Message" htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me what's on your mind..."
                  className="form-input resize-none"
                />
              </Field>

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-brand transition-all duration-300 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : status === 'success' ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Message sent!
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    Send message
                  </>
                )}
              </button>

              {status === 'success' && (
                <p className="flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300 ring-1 ring-emerald-400/20">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0" />
                  Thanks for reaching out! I'll get back to you soon.
                </p>
              )}

              {status === 'error' && (
                <p className="flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300 ring-1 ring-red-400/20">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  {errorMsg}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>

      <style>{`
        .form-input {
          width: 100%;
          border-radius: 0.75rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          padding: 0.75rem 1rem;
          font-size: 0.875rem;
          color: #fff;
          transition: border-color 0.3s, box-shadow 0.3s, background 0.3s;
          outline: none;
        }
        .form-input::placeholder { color: rgba(255,255,255,0.35); }
        .form-input:focus {
          border-color: rgba(143,118,255,0.5);
          box-shadow: 0 0 0 3px rgba(110,77,255,0.18);
          background: rgba(255,255,255,0.06);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/45"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-300 ring-1 ring-white/10 transition-colors group-hover:text-brand-200">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium uppercase tracking-wider text-white/40">
          {label}
        </span>
        <span className="block truncate text-sm font-medium text-white/80 transition-colors group-hover:text-white">
          {value}
        </span>
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group flex items-center gap-3 rounded-xl bg-white/[0.02] p-3 ring-1 ring-white/10 transition-all duration-300 hover:bg-white/5 hover:ring-brand-400/30"
      >
        {content}
      </a>
    );
  }
  return (
    <div className="group flex items-center gap-3 rounded-xl bg-white/[0.02] p-3 ring-1 ring-white/10">
      {content}
    </div>
  );
}
