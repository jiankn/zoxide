import { Link } from '@/i18n/routing';
import { KIT_CONFIG } from '@/lib/kit/config';

interface KitCalloutProps {
  locale: string;
  context?: 'home' | 'fzf' | 'macos' | 'commands';
}

const leadByContext: Record<NonNullable<KitCalloutProps['context']>, string> = {
  home: 'Done installing zoxide? Grab the modular dotfiles kit I built for macOS (zsh), Ubuntu/WSL (bash & zsh), and Windows PowerShell 7 — pre-wired with fzf previews, safe backup/rollback scripts, and 8 daily workflows.',
  fzf: 'Want this zoxide + fzf + eza + bat preview setup packaged as modular files you can source without touching the rest of your profile? Inspect the free sample scripts first.',
  macos: 'Setting up a fresh macOS terminal? I packaged my Homebrew dependency script, cached-compinit zsh modules, fzf previews, and safe backup/rollback scripts into one starter kit.',
  commands: 'Ready to turn zoxide commands into daily shortcuts (jump-to-editor, tmux session switcher, git-root jump, isolated work/personal DBs)? Inspect the starter kit and free sample configs.',
};

// English-only low-friction callout placed at the bottom of 4 high-intent pages.
export default function KitCallout({ locale, context = 'home' }: KitCalloutProps) {
  if (locale !== 'en') return null;

  return (
    <aside
      aria-label="Terminal Navigation Starter Kit"
      className="mx-auto my-8 max-w-3xl rounded-xl border border-rule border-l-[6px] border-l-[var(--line-zsh)] bg-paper p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wide text-[var(--line-zsh)]">
            Independent Starter Kit · v{KIT_CONFIG.version}
          </p>
          <h2 className="text-lg font-bold text-ink">
            {KIT_CONFIG.name}
          </h2>
          <p className="text-[15px] leading-6 text-ink-soft">
            {leadByContext[context]}
          </p>
          <p className="font-mono text-xs text-ink-soft">
            One-time ${KIT_CONFIG.priceUsd} via Stripe · Plain-text configs &amp; scripts · Inspect free samples before buying
          </p>
        </div>
        <Link
          href="/kit"
          className="shrink-0 rounded-md bg-ink px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-800"
        >
          Inspect Kit &amp; Samples →
        </Link>
      </div>
    </aside>
  );
}
