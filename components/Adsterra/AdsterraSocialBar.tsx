'use client';

import { useEffect } from 'react';
import AdsterraPreferences, { useAdsterraChoice } from './AdsterraPreferences';

const scriptId = 'adsterra-social-bar';
const scriptUrl = 'https://bauval.org/14/ba9cfde6fbd1b1752d94b4f086c5dad4';
let socialBarStarted = false;

export default function AdsterraSocialBar() {
  const choice = useAdsterraChoice();

  useEffect(() => {
    if (choice === undefined) return;

    if (choice !== 'granted') {
      // A fresh document clears the vendor's overlays and event handlers.
      if (socialBarStarted) window.location.reload();
      return;
    }

    if (socialBarStarted) return;
    socialBarStarted = true;

    const script = document.createElement('script');
    script.id = scriptId;
    script.dataset.cfasync = 'false';
    script.src = scriptUrl;
    document.body.append(script);
  }, [choice]);

  return (
    <div data-adsterra-social-bar hidden={choice !== null}>
      {choice === null && (
        <div className="mx-auto max-w-7xl px-4 pb-6">
          <div className="rounded-md border border-rule p-4">
            <AdsterraPreferences />
          </div>
        </div>
      )}
    </div>
  );
}
