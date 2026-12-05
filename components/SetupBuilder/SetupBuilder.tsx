'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/i18n/routing';
import CommandBlock from '@/components/TaskGuides/CommandBlock';
import { words } from '@/data/task-guides';
import { getPrimaryPaths } from '@/data/search-intents';
import {
  buildStops, choiceQuery, defaultChoice, osList, parseChoice, receiptFor, shellNames,
  type SetupChoice, type ShellId,
} from '@/data/setup-matrix';
import TestReceipt, { TestReceiptStatus } from './TestReceipt';
import styles from './SetupBuilder.module.css';

// 测试矩阵等其他组件通过这个事件切换生成器
export const SETUP_CHOICE_EVENT = 'zoxide:setup-choice';

const stepAnchors = {
  install: 'install-zoxide', hook: 'activate-zoxide', check: 'check-zoxide',
  visit: 'first-zoxide-session', jump: 'verify-directory-learning',
};

export default function SetupBuilder({ locale }: { locale: string }) {
  const [choice, setChoice] = useState<SetupChoice>(defaultChoice);
  const t = (en: string, zh: string, ja: string) => words(locale, en, zh, ja);

  // 首页读取网址参数（?os=ubuntu&shell=zsh），静态页面先渲染默认组合，再在浏览器里切换
  useEffect(() => {
    const params = Object.fromEntries(new URLSearchParams(window.location.search));
    // 只能在挂载后读网址，否则服务端和浏览器渲染结果不一致
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (params.os) setChoice(parseChoice(params));
    const onPick = (e: Event) => setChoice((e as CustomEvent<SetupChoice>).detail);
    window.addEventListener(SETUP_CHOICE_EVENT, onPick);
    return () => window.removeEventListener(SETUP_CHOICE_EVENT, onPick);
  }, []);

  const update = (next: SetupChoice) => {
    setChoice(next);
    window.history.replaceState(null, '', `?${choiceQuery(next)}${window.location.hash}`);
  };

  const platform = osList.find(o => o.id === choice.os)!;
  const stops = buildStops(choice, locale);
  const receipt = receiptFor(choice);
  const primary = getPrimaryPaths(locale);
  const controls = (
    <div data-setup-controls className={styles.controls}>
      <fieldset>
        <legend>{t('System', '系统', 'OS')}</legend>
        {osList.map(o => (
          <button key={o.id} type="button" aria-pressed={choice.os === o.id} className={styles.selector}
            onClick={() => update({ ...choice, os: o.id, shell: o.shells.includes(choice.shell) ? choice.shell : o.shells[0] })}>
            {o.name}
          </button>
        ))}
      </fieldset>
      <fieldset>
        <legend>Shell</legend>
        {platform.shells.map((s: ShellId) => (
          <button key={s} type="button" aria-pressed={choice.shell === s} className={styles.selector}
            onClick={() => update({ ...choice, shell: s })}>
            {shellNames[s]}
          </button>
        ))}
      </fieldset>
      <fieldset className={styles.options}>
        <legend>{t('Options', '选项', 'オプション')}</legend>
        <label>
          <input type="checkbox" checked={choice.replaceCd}
            onChange={e => update({ ...choice, replaceCd: e.target.checked })} />
          {t('Replace', '替换', '置き換え：')} <code className="font-mono text-[14px]">cd</code>
        </label>
        <label>
          <input type="checkbox" checked={choice.fzf}
            onChange={e => update({ ...choice, fzf: e.target.checked })} />
          {t('Interactive picker (fzf)', '交互选择界面（fzf）', '対話選択（fzf）')}
        </label>
      </fieldset>
    </div>
  );

  const route = (
    <ol role="list" aria-labelledby="setup-steps-heading">
      {stops.map((stop, index) => (
        <li key={stop.id} id={stepAnchors[stop.id]} className={`${styles.step} scroll-mt-24`}>
          <span className={styles.number} aria-hidden="true">{index + 1}</span>
          <div className="min-w-0">
            <h3 className="text-pretty text-[19px] leading-tight font-extrabold tracking-[-0.02em] text-ink sm:text-xl">
              <span className="sr-only">{t('Step', '第', 'ステップ')} {index + 1}{t(': ', ' 步：', '：')}</span>{stop.title}
            </h3>
            <p className="mt-1 max-w-[68ch] text-sm leading-[1.45] text-ink-soft">{stop.lead}</p>
            {stop.note && <p className="mt-2 rounded-md bg-[#fff4d6] px-2.5 py-2 text-sm leading-[1.45] text-[#5b4710]">{stop.note}</p>}
          </div>
          <div className={styles.command}>
            <CommandBlock
              code={stop.code}
              locale={locale}
              label={choice.os === 'nixos' && stop.id === 'install' ? 'configuration.nix' : shellNames[choice.shell]}
            />
          </div>
        </li>
      ))}
    </ol>
  );

  const symptoms = [
    { href: primary.commandNotFound, title: <code className="font-mono text-[14px]">z: command not found</code>, text: t('The init line did not run in this shell', '这个 Shell 没有执行初始化那一行', 'このシェルで初期化行が実行されていません') },
    { href: primary.noMatch, title: <code className="font-mono text-[14px]">no match found</code>, text: t('The database has not seen that folder yet', '数据库还没记住那个目录', 'まだそのディレクトリを記録していません') },
    { href: '/tools/ranking-simulator', title: t('z opens the wrong folder', 'z 跳到了别的目录', 'z が別の場所へ移動する'), text: t('See how the ranking picked it', '看看排名是怎么选的', '順位の決まり方を見る') },
    { href: primary.doctor, title: <>{t('Run', '运行', '実行：')} <code className="font-mono text-[14px]">npx zoxide-doctor</code></>, text: t('Checks PATH, hook and profile in one go', '一次检查 PATH、hook 和配置文件', 'PATH・hook・設定ファイルをまとめて確認') },
    { href: '/tutorials/uninstall-zoxide', title: t('Remove zoxide', '卸载 zoxide', 'zoxide を削除'), text: t('Init line, program and database, in that order', '按顺序删初始化行、程序和数据库', '初期化行・本体・データベースの順に削除') },
  ];

  return (
    <div data-setup-panel className={styles.panel}>
      {controls}
      <div className={styles.quickLinks}>
        <a href="#setup-test-receipt" className="inline-flex min-h-10 items-center underline">
          <TestReceiptStatus receipt={receipt} locale={locale} />
        </a>
        <a href="#setup-troubleshooting" className="inline-flex min-h-10 items-center font-bold underline">
          {t('Troubleshoot', '排查问题', 'トラブル対処')}
        </a>
      </div>
      <div className={styles.content}>
        <section data-setup-main className="min-w-0" aria-labelledby="setup-steps-heading">
          <h2 id="setup-steps-heading" className="sr-only">{t('Setup steps', '配置步骤', '設定手順')}</h2>
          <div data-setup-route>{route}</div>
          <div className={styles.resources}>
            <Link href={platform.guide}>{t(`Full ${platform.name} guide`, `${platform.name} 完整教程`, `${platform.name} の詳しい手順`)}</Link>
            <Link href="/contact">{t('Report a failed step', '反馈失败的步骤', '失敗した手順を報告')}</Link>
          </div>
        </section>
        <aside data-setup-aside className="grid min-w-0 gap-4">
          <div id="setup-test-receipt" className="scroll-mt-24">
            <TestReceipt receipt={receipt} locale={locale} />
          </div>
          <section id="setup-troubleshooting" className="scroll-mt-24">
            <h2 className="mb-1 text-lg font-extrabold text-ink">{t('Already installed?', '已经装过了？', 'すでに導入済み？')}</h2>
            <ul role="list" className="divide-y divide-[var(--setup-rule)]">
              {symptoms.map(s => (
                <li key={s.href}>
                  <Link href={s.href} className="block py-2 text-sm font-bold text-[var(--setup-link)] hover:underline">
                    {s.title}
                    <span className="block text-[13px] font-normal text-ink-soft">{s.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
