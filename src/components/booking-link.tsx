import type { ReactNode } from 'react';
import { BOOKING_URL } from '@/lib/services';
import { capturePostHog, type ButtonLocation } from '@/lib/posthog';

export function BookingLink({ location, children, className }: { location: ButtonLocation; children: ReactNode; className?: string }) {
  return <a href={BOOKING_URL} target="_blank" rel="noreferrer" className={className} onClick={() => { void capturePostHog('booking_click', window.location.pathname, { location }); }}>{children}</a>;
}
