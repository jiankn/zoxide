'use client';

import { useEffect, useRef } from 'react';

export function trackKitEvent(event: string, properties?: Record<string, string>) {
  const analytics = window as Window & {
    pvuv?: (command: 'event', name: string, properties?: Record<string, string>) => void;
  };
  if (typeof analytics.pvuv !== 'function') return false;
  analytics.pvuv('event', event, properties);
  return true;
}

export default function KitView({ placement }: { placement?: string }) {
  const marker = useRef<HTMLSpanElement>(null);
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    let observer: IntersectionObserver | undefined;
    let timer: number | undefined;
    let attempts = 0;
    const emit = () => {
      if (sent.current) return;
      sent.current = trackKitEvent(
        placement ? 'kit_cta_view' : 'kit_page_view',
        placement ? { placement } : undefined,
      );
      if (!sent.current && ++attempts < 8) timer = window.setTimeout(emit, 250);
    };

    const panel = marker.current?.parentElement;
    if (placement && panel && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer?.disconnect();
          emit();
        }
      }, { threshold: 0.2 });
      observer.observe(panel);
    } else {
      emit();
    }
    return () => {
      observer?.disconnect();
      window.clearTimeout(timer);
    };
  }, [placement]);

  return <span ref={marker} hidden />;
}
