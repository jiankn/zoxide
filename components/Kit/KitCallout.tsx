import { Link } from '@/i18n/routing';
import { KIT_CONFIG } from '@/lib/kit/config';
import KitView from './KitView';

interface KitCalloutProps {
  locale: string;
  context?: 'home' | 'fzf' | 'macos' | 'commands' | 'fzf-preview';
}

const leadByContext: Record<Exclude<KitCalloutProps['context'], 'home' | undefined>, string> = {
  fzf: 'Want this zoxide + fzf + eza + bat preview setup packaged as modular files you can source without touching the rest of your profile? Inspect the free sample scripts first.',
  macos: 'Setting up a fresh macOS terminal? I packaged my Homebrew dependency script, cached-compinit zsh modules, fzf previews, and safe backup/rollback scripts into one starter kit.',
  commands: 'Ready to turn zoxide commands into daily shortcuts (jump-to-editor, tmux session switcher, git-root jump, isolated work/personal DBs)? Inspect the starter kit and free sample configs.',
  'fzf-preview': 'Get this style of directory preview in a reusable set of shell configs.',
};

export default function KitCallout({ locale, context = 'home' }: KitCalloutProps) {
  if (locale !== 'en') return null;
  const action = (
    <Link
      href="/kit"
      data-pvuv-event="kit_cta_click"
      data-pvuv-placement={context}
      className={context === 'home'
        ? 'inline-flex min-h-11 items-center gap-2 rounded-lg bg-[var(--cobalt-action,#2149c7)] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[var(--cobalt-action-hover,#16379c)]'
        : 'shrink-0 rounded-md bg-ink px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-800'}
    >
      See the 8 workflows <span aria-hidden="true">→</span>
    </Link>
  );

  if (context === 'home') {
    return (
      <aside aria-labelledby="home-kit-title" className="grid min-w-0 gap-3.5 rounded-[14px] border border-[var(--cobalt-rule,var(--rule))] bg-paper p-4 sm:p-5 lg:p-[22px]">
        <KitView placement={context} />
        <div>
          <h2 id="home-kit-title" className="max-w-[16ch] text-balance text-2xl leading-[1.1] font-extrabold tracking-[-0.03em] text-ink lg:text-3xl">{KIT_CONFIG.name}</h2>
          <p className="mt-1.5 text-[15px] leading-6 text-ink-soft">Modular, plain-text configs for the shell you already use.</p>
        </div>
        <p className="flex flex-wrap gap-x-2.5 gap-y-1 text-[13px] leading-5 text-ink-soft">
          <span>macOS (zsh)</span>
          <span>Ubuntu/WSL (bash &amp; zsh)</span>
          <span>Windows (PowerShell 7)</span>
        </p>
        <ul role="list" className="divide-y divide-[var(--cobalt-rule,var(--rule))] border-y border-[var(--cobalt-rule,var(--rule))] text-sm leading-5 text-ink">
          <li className="py-1.5">fzf directory previews</li>
          <li className="py-1.5">Backup and rollback scripts</li>
          <li className="py-1.5">8 daily terminal workflows</li>
        </ul>
        <p className="flex flex-wrap items-baseline gap-x-2.5 text-sm text-ink-soft">
          <strong className="text-[28px] leading-none font-extrabold tracking-[-0.035em] text-ink">${KIT_CONFIG.priceUsd}</strong>
          <span>One-time via Stripe</span>
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 lg:flex-col lg:items-start">
          {action}
          <Link href="/kit/#free-samples" className="inline-flex min-h-9 items-center text-sm font-bold text-[var(--cobalt-action-hover,#16379c)] underline hover:decoration-2">
            View free samples
          </Link>
        </div>
      </aside>
    );
  }

  const compact = context === 'fzf-preview';

  return (
    <aside
      aria-label="Terminal Navigation Starter Kit"
      className={compact ? 'my-3 rounded-lg border border-blue-200 bg-blue-50 p-4' : 'mx-auto my-8 max-w-3xl rounded-xl border border-rule bg-paper p-6'}
    >
      <KitView placement={context} />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-2">
          {compact ? (
            <p className="font-bold text-ink">Want to keep this preview setup?</p>
          ) : <h2 className="text-lg font-bold text-ink">{KIT_CONFIG.name}</h2>}
          <p className="text-[15px] leading-6 text-ink-soft">
            {leadByContext[context]}
          </p>
          <p className="font-mono text-xs text-ink-soft">
            One-time ${KIT_CONFIG.priceUsd} via Stripe · Plain-text configs &amp; scripts · Inspect free samples before buying
          </p>
        </div>
        {action}
      </div>
    </aside>
  );
}
