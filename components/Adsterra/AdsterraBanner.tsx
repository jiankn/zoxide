'use client';

import { useEffect, useRef } from 'react';
import { Link } from '@/i18n/routing';
import AdsterraPreferences, { useAdsterraChoice } from './AdsterraPreferences';

const bannerOptions = {
  key: '26e888114c468cd942c1cbd4f2a8e9d7',
  format: 'iframe',
  height: 250,
  width: 300,
  params: {},
};
const bannerScript = 'https://bauval.org/22/26e888114c468cd942c1cbd4f2a8e9d7';

export default function AdsterraBanner() {
  const choice = useAdsterraChoice();
  const slotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slot = slotRef.current;
    if (choice !== 'granted' || !slot) return;

    const desktop = window.matchMedia('(min-width: 64rem)');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !desktop.matches) return;
      observer.disconnect();

      // Adsterra's tag reads atOptions and renders alongside its script.
      Object.assign(window, { atOptions: bannerOptions });
      const script = document.createElement('script');
      script.dataset.cfasync = 'false';
      script.src = bannerScript;
      slot.append(script);
    }, { rootMargin: '160px 0px' });

    const updateViewport = () => {
      observer.disconnect();
      if (desktop.matches) observer.observe(slot);
      else slot.replaceChildren();
    };

    updateViewport();
    desktop.addEventListener('change', updateViewport);
    return () => {
      observer.disconnect();
      desktop.removeEventListener('change', updateViewport);
      slot.replaceChildren();
    };
  }, [choice]);

  if (choice === 'denied') return null;

  return (
    <aside className="my-10 hidden lg:block" data-adsterra-banner aria-label="Advertisement">
      {choice === 'granted' ? (
        <div className="mx-auto w-[300px] text-center">
          <div className="mb-2 flex justify-between text-xs text-gray-600">
            <span>Advertisement</span>
            <Link href="/privacy-policy/#adsterra-settings" className="underline">Ad settings</Link>
          </div>
          <div ref={slotRef} data-adsterra-slot className="h-[250px] w-[300px] overflow-hidden" />
        </div>
      ) : (
        <div className="mx-auto max-w-md rounded-md border border-rule p-4">
          <div className="mb-2 text-xs font-semibold text-gray-600">Advertisement</div>
          <AdsterraPreferences />
          <Link href="/privacy-policy/#adsterra-settings" className="mt-2 inline-block text-xs text-gray-600 underline">
            Privacy and ad settings
          </Link>
        </div>
      )}
    </aside>
  );
}
