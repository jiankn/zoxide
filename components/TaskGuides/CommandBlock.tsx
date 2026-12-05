'use client';

import { useState } from 'react';
import { words } from '@/data/task-guides';

export default function CommandBlock({ code, locale, onCopy, label }: { code: string; locale: string; onCopy?: () => void; label?: string }) {
  const [copied, setCopied] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const copyButton = (
    <button
      type="button"
      aria-label={copied === code ? words(locale, 'Copied', '已复制', 'コピー済み') : words(locale, 'Copy command', '复制命令', 'コマンドをコピー')}
      className={label
        ? 'min-h-8 min-w-16 rounded-md border border-[#5a6a87] bg-[#263651] px-2.5 text-xs font-bold text-white hover:bg-[#354a6d] pointer-coarse:min-h-11'
        : 'absolute right-2 top-2 rounded-md bg-[#26314a] px-2.5 py-1 font-mono text-xs font-semibold text-[#cfd8ea] transition-colors hover:bg-[#34405c]'}
      onClick={async () => {
        try { await navigator.clipboard.writeText(code); }
        catch { setFailed(true); setCopied(null); return; }
        setCopied(code);
        setFailed(false);
        onCopy?.();
      }}
    >
      {copied === code ? words(locale, 'Copied', '已复制', 'コピー済み') : words(locale, 'Copy', '复制', 'コピー')}
    </button>
  );
  return <div className="relative min-w-0 overflow-hidden rounded-[10px] bg-[var(--code-bg)]">
    {label && (
      <div className="flex items-center justify-between gap-2 border-b border-[#34425e] py-1 pr-1.5 pl-3 text-xs font-semibold text-[#c2cee5]">
        <span>{label}</span>
        {copyButton}
      </div>
    )}
    <pre tabIndex={0} className={label
      ? 'max-w-full [overflow-wrap:anywhere] px-3 py-2.5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-[var(--code-fg)]'
      : 'max-w-full overflow-x-auto py-3 pl-4 pr-24 font-mono text-[14px] leading-6 text-[var(--code-fg)]'}><code>{code}</code></pre>
    {!label && copyButton}
    {failed && <p role="status" className="px-4 pb-3 text-sm text-[var(--code-fg)]">{words(locale, 'Copy was blocked. Select the command text and copy it manually.', '复制被阻止，请选择命令文本手动复制。', 'コピーできません。テキストを選択して手動でコピーしてください。')}</p>}
  </div>;
}
