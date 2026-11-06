import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Common wrapper for routed pages: top padding to clear the fixed navbar,
 * a min-height, and a fade-up entrance animation keyed to the route so it
 * replays on every navigation.
 */
export default function PageShell({ children, className = '' }: Props) {
  const { pathname } = useLocation();
  return (
    <div
      key={pathname}
      className={`animate-fade-up min-h-screen pt-28 pb-20 sm:pt-32 ${className}`}
    >
      {children}
    </div>
  );
}
