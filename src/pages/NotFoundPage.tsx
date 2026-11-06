import { Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';
import PageShell from '@/components/PageShell';

export default function NotFoundPage() {
  return (
    <PageShell>
      <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
        <p className="font-display text-7xl font-bold gradient-text">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-white">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-white/55">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-brand transition-all duration-300 hover:scale-[1.03]"
        >
          <HomeIcon className="h-4 w-4" />
          Back home
        </Link>
      </div>
    </PageShell>
  );
}
