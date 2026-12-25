import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import type { Interest } from '@/lib/services';
import { capturePostHog, type ButtonLocation } from '@/lib/posthog';
export function ConsultationLink({ interest = 'unsure', location, children, className }: { interest?: Interest; location: ButtonLocation; children: ReactNode; className?: string }) {
  return <Link to="/review" search={{ interest }} className={className} onClick={() => { void capturePostHog('consultation_clicked', window.location.pathname, { path: interest, location }); }}>{children}</Link>;
}
