'use client';

import { useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';

type Choice = 'granted' | 'denied';

const storageKey = 'zoxide-adsterra-consent-v2';
const bannerStorageKey = 'zoxide-adsterra-consent-v1';
const changeEvent = 'zoxide-adsterra-consent-change';
const sixMonths = 180 * 24 * 60 * 60 * 1000;
let tabChoice: Choice | null = null;

function getChoice(): Choice | null {
  if (tabChoice) return tabChoice;

  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? 'null');
    if (stored?.expires > Date.now() && (stored.choice === 'granted' || stored.choice === 'denied')) {
      return stored.choice;
    }

    const bannerChoice = JSON.parse(localStorage.getItem(bannerStorageKey) ?? 'null');
    if (bannerChoice?.expires > Date.now() && bannerChoice.choice === 'denied') {
      return 'denied';
    }
  } catch {
    return null;
  }
  return null;
}

function subscribe(onChange: () => void) {
  window.addEventListener(changeEvent, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function useAdsterraChoice() {
  return useSyncExternalStore(subscribe, getChoice, () => undefined);
}

function saveChoice(choice: Choice) {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ choice, expires: Date.now() + sixMonths }));
    tabChoice = null;
  } catch {
    tabChoice = choice;
  }
  window.dispatchEvent(new Event(changeEvent));
}

export default function AdsterraPreferences({ showStatus = false }: { showStatus?: boolean }) {
  const t = useTranslations('common.adsterra');
  const choice = useAdsterraChoice();

  return (
    <div className="space-y-2 text-sm text-ink">
      <div>{t('description')}</div>
      <div className="flex flex-wrap gap-2">
        {(['granted', 'denied'] as const).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={choice === option}
            className="min-h-10 rounded-md border border-rule bg-white px-3 text-sm font-semibold text-ink hover:bg-gray-100 aria-pressed:border-ink"
            onClick={() => saveChoice(option)}
          >
            {t(option === 'granted' ? 'allow' : 'decline')}
          </button>
        ))}
      </div>
      {showStatus && choice && <div role="status">{t(choice)}</div>}
    </div>
  );
}
