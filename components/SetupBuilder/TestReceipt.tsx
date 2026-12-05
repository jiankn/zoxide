import { Link } from '@/i18n/routing';
import { words } from '@/data/task-guides';
import type { Receipt } from '@/data/setup-matrix';

type ReceiptProps = { receipt: Receipt | null; locale: string };

export function TestReceiptStatus({ receipt, locale }: ReceiptProps) {
  const t = (en: string, zh: string, ja: string) => words(locale, en, zh, ja);
  const label = !receipt
    ? t('Not tested yet', '还没测过', '未検証')
    : receipt.caveat
      ? t('Shell tested · fzf unverified', 'Shell 已测 · fzf 未验证', 'シェル検証済み・fzf は未検証')
      : t('Shell initialization tested', '已验证 Shell 初始化', 'シェル初期化を検証済み');
  const color = !receipt ? 'text-ink-soft' : receipt.caveat ? 'text-[#795006]' : 'text-[#196144]';

  return (
    <span className={'inline-flex items-center gap-1.5 text-sm font-bold ' + color}>
      <span className="size-2 shrink-0 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}

// 只用站内回执呈现已经验证的范围。
export default function TestReceipt({ receipt, locale, compact = false }: ReceiptProps & { compact?: boolean }) {
  const t = (en: string, zh: string, ja: string) => words(locale, en, zh, ja);
  const lang = locale === 'zh' || locale === 'ja' ? locale : 'en';
  const recordClass = 'font-bold text-[var(--setup-link,var(--ink))] underline hover:decoration-2';
  const columns = compact ? 'sm:grid-cols-[auto_minmax(0,1fr)_auto_minmax(0,1fr)]' : '';

  return (
    <div className="rounded-xl border border-[var(--setup-rule,var(--rule))] bg-[var(--setup-tint,var(--paper))] p-4" aria-live="polite">
      <h2 className="text-lg leading-tight font-extrabold text-ink">{t('Test receipt', '测试回执', 'テスト記録')}</h2>
      <p className="mt-2"><TestReceiptStatus receipt={receipt} locale={locale} /></p>
      {receipt ? (
        <>
          {receipt.caveat && <p className="mt-2 text-sm text-ink-soft">{receipt.caveat[lang]}</p>}
          <dl className={'mt-2.5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-[13px] text-ink-soft [&_dd]:[overflow-wrap:anywhere] [&_dd]:text-ink [&_dd]:tabular-nums ' + columns}>
            <dt>{t('Where', '环境', '環境')}</dt>
            <dd>{receipt.where}</dd>
            <dt>zoxide</dt>
            <dd>{receipt.zoxide}</dd>
            <dt>Shell</dt>
            <dd>{receipt.shell}</dd>
            <dt>{t('Run on', '测试日期', '実施日')}</dt>
            <dd><time dateTime={receipt.date}>{receipt.date}</time></dd>
          </dl>
          <p className="mt-2.5 text-sm">
            {receipt.recordLabel === 'guide' ? (
              <Link href={receipt.record} className={recordClass}>{t('Read the test write-up', '查看测试记录', 'テストの記録を読む')} →</Link>
            ) : (
              <a href={receipt.record} className={recordClass}>{t('Open the archived output', '打开归档的原始输出', '保存した出力を開く')} →</a>
            )}
          </p>
        </>
      ) : (
        <p className="mt-2 text-sm text-ink-soft">
          {t('Use the setup checks to verify this shell on your machine.', '可用本页的验证步骤检查本机配置。', 'このページの手順で手元の環境の動作を確認できます。')}
        </p>
      )}
    </div>
  );
}
