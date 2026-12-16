'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';

// PWAProvider (service worker registration, install prompt, offline indicator)
// is mounted by <Providers> inside app/dashboard/layout.tsx only. Without this,
// visitors on the login / quick-access / virtual-assistant pages — where people
// actually decide to add the app to their device — never get a service worker
// or an install prompt.
//
// It is mounted as a *sibling* (no children) so these pages keep their normal
// server rendering, and it stays off:
//   - /dashboard: already mounted there by <Providers> (avoids a second prompt
//     and a second registration)
//   - /embed, /share: public chart embeds that run inside other sites' iframes,
//     where an install banner makes no sense
const PWAProvider = dynamic(() => import('@/components/PWAProvider'), {
  ssr: false,
  loading: () => null,
});

const PWA_PUBLIC_PREFIXES = ['/auth', '/virtual-assistant', '/offline'];

export default function PublicPwaMount() {
  const pathname = usePathname() ?? '';
  const enabled = PWA_PUBLIC_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (!enabled) {
    return null;
  }

  return <PWAProvider>{null}</PWAProvider>;
}
