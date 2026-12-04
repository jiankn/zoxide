import { Link } from '@/i18n/routing';
import { KIT_CONFIG } from '@/lib/kit/config';
import KitView from './KitView';

interface KitCalloutProps {
  locale: string;
  context?: 'home' | 'fzf' | 'macos' | 'commands' | 'builder' | 'fzf-preview';
  fzf?: boolean;
}

const leadByContext: Record<NonNullable<KitCalloutProps['context']>, string> = {
  home: 'Done installing zoxide? Grab the modular dotfiles kit I built for macOS (zsh), Ubuntu/WSL (bash & zsh), and Windows PowerShell 7 — pre-wired with fzf previews, safe backup/rollback scripts, and 8 daily workflows.',
  fzf: 'Want this zoxide + fzf + eza + bat preview setup packaged as modular files you can source without touching the rest of your profile? Inspect the free sample scripts first.',
  macos: 'Setting up a fresh macOS terminal? I packaged my Homebrew dependency script, cached-compinit zsh modules, fzf previews, and safe backup/rollback scripts into one starter kit.',
  commands: 'Ready to turn zoxide commands into daily shortcuts (jump-to-editor, tmux session switcher, git-root jump, isolated work/personal DBs)? Inspect the starter kit and free sample configs.',
  builder: 'Add folder previews and shortcuts for jumping to an editor or switching tmux projects.',
  'fzf-preview': 'Get this style of directory preview in a reusable set of shell configs.',
};

export default function KitCallout({ locale, context = 'home', fzf = false }: KitCalloutProps) {
  if (locale !== 'en') return null;
  const compact = context === 'builder' || context === 'fzf-preview';

  return (
    <aside
      aria-label="Terminal Navigation Starter Kit"
      className={compact ? 'my-3 rounded-lg border border-blue-200 bg-blue-50 p-4' : 'mx-auto my-8 max-w-3xl rounded-xl border border-rule bg-paper p-6'}
    >
      <KitView placement={context} />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 space-y-2">
          {compact ? (
            <p className="font-bold text-ink">{context === 'builder' ? 'Set up and ready for more?' : 'Want to keep this preview setup?'}</p>
          ) : <h2 className="text-lg font-bold text-ink">{KIT_CONFIG.name}</h2>}
          <p className="text-[15px] leading-6 text-ink-soft">
            {context === 'builder' && fzf
              ? 'Add a directory tree to the fzf picker using the kit’s reusable preview configs.'
              : leadByContext[context]}
          </p>
          <p className="font-mono text-xs text-ink-soft">
            One-time ${KIT_CONFIG.priceUsd} via Stripe · Plain-text configs &amp; scripts · Inspect free samples before buying
          </p>
        </div>
        <Link
          href="/kit"
          data-pvuv-event="kit_cta_click"
          data-pvuv-placement={context}
          className="shrink-0 rounded-md bg-ink px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-800"
        >
          See the 8 workflows →
        </Link>
      </div>
    </aside>
  );
}
