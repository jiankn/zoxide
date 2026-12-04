'use client';

import { useState } from 'react';
import CommandBlock from '@/components/TaskGuides/CommandBlock';
import { KIT_FREE_SAMPLES } from '@/lib/kit/config';
import { trackKitEvent } from './KitView';

export default function SampleTabs() {
  const [activeId, setActiveId] = useState<string>(KIT_FREE_SAMPLES[0].id);
  const active = KIT_FREE_SAMPLES.find((s) => s.id === activeId) ?? KIT_FREE_SAMPLES[0];

  return (
    <div className="rounded-xl border border-rule bg-paper">
      <div
        role="tablist"
        aria-label="Free sample config files"
        className="flex flex-wrap gap-2 border-b border-rule px-4 py-3"
      >
        {KIT_FREE_SAMPLES.map((sample) => {
          const isSelected = sample.id === active.id;
          return (
            <button
              key={sample.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(sample.id)}
              className={`rounded-md border px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                isSelected
                  ? 'border-[var(--line-zsh)] bg-[var(--line-zsh)] text-white'
                  : 'border-rule bg-[var(--background)] text-ink hover:border-ink'
              }`}
            >
              {sample.filename}
            </button>
          );
        })}
      </div>
      <div className="space-y-4 p-5">
        <p className="text-sm leading-6 text-ink-soft">{active.summary}</p>
        <CommandBlock code={active.code} locale="en" onCopy={() => trackKitEvent('kit_sample_copy', { sample: active.id })} />
      </div>
    </div>
  );
}
