'use client';

import { useEffect, useState } from 'react';
import KitView from './KitView';

export default function KitStickyCheckout({ href, price }: { href: string; price: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('kit-hero');
    const checkout = document.getElementById('checkout');
    if (!hero || !checkout || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(() => {
      setVisible(hero.getBoundingClientRect().bottom <= 0 && checkout.getBoundingClientRect().top >= window.innerHeight);
    });
    observer.observe(hero);
    observer.observe(checkout);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      hidden={!visible}
      aria-label="Starter Kit checkout"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <div className="pointer-events-auto flex items-center gap-4 rounded-lg border border-rule bg-paper p-2 pl-4 shadow-lg">
        <KitView placement="kit_sticky" />
        <a href="#kit-refunds" className="text-xs text-ink-soft underline">
          No refunds after download
        </a>
        <a
          className="rounded-md bg-[#1d4ed8] px-4 py-3 text-sm font-semibold text-white hover:bg-blue-800"
          href={href}
          data-pvuv-event="kit_checkout_click"
          data-pvuv-placement="kit_sticky"
        >
          Get the kit · ${price}
        </a>
      </div>
    </aside>
  );
}
