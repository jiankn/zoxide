import SetupBuilder from '@/components/SetupBuilder/SetupBuilder';
import TestMatrix from '@/components/SetupBuilder/TestMatrix';
import KitCallout from '@/components/Kit/KitCallout';
import { Link } from '@/i18n/routing';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { generateMultilingualMetadata } from '@/lib/seo/metadata';
import { getHomeGuide } from '@/data/home-guide';
import { getPrimaryPaths } from '@/data/search-intents';
import cobalt from './cobalt.module.css';

const contextualLinkCopy = {
  en: {
    features: 'Learn what zoxide is and how it ranks directories →',
    fix: 'Follow the detailed fix →',
    faq: 'Read every FAQ and troubleshooting path →',
  },
  zh: {
    features: '了解 zoxide 是什么、如何给目录排序 →',
    fix: '查看详细排查步骤 →',
    faq: '查看全部常见问题与排错入口 →',
  },
  ja: {
    features: 'zoxide の仕組みと順位付けを見る →',
    fix: '詳しい解決手順を見る →',
    faq: 'FAQ とトラブル解決をすべて見る →',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('seo');

  // 根据语言设置不同的描述（优化长度：155-160字符）
  const description = locale === 'en'
    ? 'Install zoxide on Ubuntu, macOS and Windows. Configure your shell and fzf, learn directory jumping, and fix common setup errors with this unofficial guide.'
    : 'zoxide 是一个智能的目录跳转工具，使用 Rust 编写，性能卓越。支持模糊搜索、学习你的使用习惯，让终端导航变得轻松高效。';

  // 生成多语言 SEO 元数据（包括 canonical 和 hreflang）
  // 直接从 params 获取 locale，确保 canonical URL 与 URL 路径一致
  return generateMultilingualMetadata(
    locale,
    '',
    {
      title: t('titles.home'),
      description,
      keywords: t('main'),
    }
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  // 启用静态渲染 (SSG)
  setRequestLocale(locale);

  const t = (en: React.ReactNode, zh: string, ja: string) => locale === 'zh' ? zh : locale === 'ja' ? ja : en;
  const guide = getHomeGuide(locale);
  const linkCopy = contextualLinkCopy[locale === 'zh' || locale === 'ja' ? locale : 'en'];
  const primary = getPrimaryPaths(locale);
  const troubleshootingGuidePaths = [
    primary.commandNotFound,
    primary.init,
    primary.noMatch,
    primary.commands,
    primary.fzf,
  ];

  const home = await getTranslations('home');
  const useCobalt = locale === 'en';
  const authorLink = (
    <Link href="/about" className="text-sm underline">
      {locale === 'zh' ? 'Jacky Jian 编写的独立指南' : 'Jacky Jian による独立ガイド'}
    </Link>
  );
  const findings = [
    {
      context: 'Windows 11 / PowerShell 7.6.6',
      title: t('A healthy report can miss a broken hook', 'healthy 报告也可能漏掉失效的 hook', 'healthy でも hook の問題は残る'),
      evidence: useCobalt ? (
        <><samp>zoxide-doctor: healthy</samp>{'\n'}<span aria-hidden="true" className="select-none">PS&gt; </span>zoxide query --list</>
      ) : 'zoxide-doctor: healthy\n# Does a new directory appear in history?\nzoxide query --list',
      description: t('The doctor found the init line even after a prompt theme replaced zoxide’s hook. Visit a new folder and check if it appears in history.', 'Windows 11 / PowerShell 7.6.6 实测复现了主题在 zoxide 后覆盖 prompt：CLI 能找到初始化行，但目录学习停止。', 'Windows 11 / PowerShell 7.6.6 で、テーマが後から prompt を上書きするケースを再現。初期化行はあっても学習が止まりました。'),
      href: primary.doctor,
      link: t('Read the report', '查看报告与能力限制', 'レポートと制限を読む'),
    },
    {
      context: 'Keyword matching',
      title: t('A saved path can still fail to match', '有历史记录，仍可能 No match found', '履歴があっても一致しない理由'),
      evidence: useCobalt ? (
        <>~/work/web-app/<span>src</span>{'\n'}<samp>Last component: src</samp></>
      ) : '~/work/web-app/src\n# Last directory component: src',
      description: t(
        <>A query ending in <code>web</code> misses this path because its last component is <code>src</code>. Check keyword order and your current directory before resetting history.</>,
        '最后一个关键词必须匹配末级目录，结尾为 web 的查询不能选中 web-app/src。重置历史前先查关键词顺序与当前目录。',
        '最後の語は末尾のディレクトリ名に一致する必要があります。末尾が web の検索語では web-app/src を選べません。履歴削除前に語順と現在地を確認。',
      ),
      href: primary.noMatch,
      link: t('See matching cases', '查看匹配问题实测', 'マッチの検証を読む'),
    },
  ];

  return (
    <div className={useCobalt ? cobalt.home : 'flex flex-col'}>
      {/* 首屏：标题 + 配置生成器。生成器在服务端先渲染默认组合（macOS + zsh）的完整命令 */}
      <section id="setup-builder" className={useCobalt ? `scroll-mt-20 ${cobalt.hero}` : 'scroll-mt-20 border-b border-rule bg-[var(--background)]'}>
        <div className={useCobalt ? cobalt.frame : 'container mx-auto max-w-7xl px-4 pb-12 pt-8 md:px-7 md:pt-10'}>
          <div className={useCobalt ? cobalt.homeIntro : 'grid gap-x-9 gap-y-3 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start'}>
            <h1 className={useCobalt ? cobalt.display : 'max-w-[20ch] text-[34px] font-extrabold leading-[1.08] tracking-[-0.025em] text-ink md:text-[44px]'}>
              {home('title')}
            </h1>
            <p className={useCobalt ? cobalt.lede : 'text-[15px] leading-6 text-ink-soft'}>
              {home('description')}
            </p>
          </div>
          {!useCobalt && (
            <p className="mb-6 mt-4 max-w-[60ch] text-lg leading-7 text-ink">
              {locale === 'zh' ? '选择系统和 Shell，验证 zoxide 能否记住一个新目录。' : 'OS とシェルを選び、新しいディレクトリが記録されるか確認します。'}{' '}
              {authorLink}
            </p>
          )}
          <SetupBuilder locale={locale} />
        </div>
      </section>

      {/* 主内容区域 */}
      <div className={useCobalt ? `${cobalt.frame} pb-16 pt-8` : 'container mx-auto max-w-6xl px-5 pb-16 pt-8'}>
        <div className="space-y-16">
          <div className={useCobalt ? cobalt.findingsAndKit : undefined}>
            <section id="tested-findings" aria-labelledby="tested-findings-heading" className={`scroll-mt-24 ${useCobalt ? cobalt.findings : 'border-t border-gray-200 pt-10'}`}>
              <h2 id="tested-findings-heading" className={useCobalt ? cobalt.findingsHeading : 'font-serif text-3xl font-bold'}>
                {t('Two zoxide pitfalls we tested', '实测能帮你发现什么', '実測から分かった落とし穴')}
              </h2>
              {useCobalt ? (
                <p className={cobalt.findingsByline}>
                  <span><time dateTime="2026-10">October 2026</time> <span aria-hidden="true">·</span></span>
                  <Link href="/about">How Jacky Jian tests these guides</Link>
                </p>
              ) : (
                <p className="mt-4 max-w-3xl leading-7 text-gray-600">{t('', '以下结论来自教程中记录的 2026 年 10 月测试。链接内保留环境、命令、输出与适用边界。', '2026年10月のガイド内の検証に基づく結果です。環境・コマンド・出力・制限は各リンク先で確認できます。')}</p>
              )}
              <div className={useCobalt ? cobalt.findingsList : 'mt-8 grid gap-8 md:grid-cols-2'}>
                {findings.map((finding) => {
                  const evidence = (
                    <pre className={useCobalt ? cobalt.findingsEvidence : 'mt-4 overflow-x-auto rounded-lg bg-gray-950 p-4 text-sm text-white'}>
                      <code>{finding.evidence}</code>
                    </pre>
                  );
                  return (
                    <article key={finding.href} className={useCobalt ? cobalt.findingsArticle : 'min-w-0'}>
                      <div className={useCobalt ? cobalt.findingsCopy : undefined}>
                        {useCobalt && <p>{finding.context}</p>}
                        <h3 className={useCobalt ? undefined : 'text-xl font-semibold'}>{finding.title}</h3>
                        {!useCobalt && evidence}
                        <p className={useCobalt ? undefined : 'mt-4 leading-7'}>{finding.description}</p>
                      </div>
                      {useCobalt && evidence}
                      <Link href={finding.href} className={useCobalt ? cobalt.findingsLink : 'mt-3 inline-block text-blue-700 underline'}>
                        {finding.link}{useCobalt && <span aria-hidden="true"> →</span>}
                      </Link>
                    </article>
                  );
                })}
              </div>
              {!useCobalt && (
                <Link href="/about" className="mt-6 inline-block font-semibold text-blue-700 hover:text-blue-900">
                  {t('', '我们如何测试与维护指南', 'ガイドの検証・更新方針')}
                </Link>
              )}
            </section>
            {useCobalt && <KitCallout locale={locale} context="home" />}
          </div>

          <section id="what-zoxide-does" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{guide.overview.title}</h2>
            <div className="max-w-3xl space-y-4 text-lg leading-8 text-gray-700">
              {guide.overview.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {guide.overview.points.map((point) => (
                <div key={point.title} className="rounded-xl border border-gray-200 bg-white p-5">
                  <h3 className="text-lg font-semibold text-gray-900">{point.title}</h3>
                  <p className="mt-2 leading-7 text-gray-600">{point.text}</p>
                </div>
              ))}
            </div>
            <Link href={primary.definition} className="mt-6 inline-block font-semibold text-blue-700 hover:text-blue-900">
              {linkCopy.features}
            </Link>
          </section>

          <section id="tested-setups" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('Which setups we have tested', '哪些组合实测过', '検証済みの組み合わせ')}</h2>
            <p className="max-w-3xl text-lg leading-8 text-gray-700">{t('A Tested cell means we ran zoxide with that shell on that system and recorded the output; its receipt links to the write-up or the archived output. Select a cell to load its commands into the builder above. Combinations we have not run stay marked as not tested.', '“已测”表示我们在这个系统上用这个 Shell 实际跑过 zoxide 并记录了输出，回执里能点开测试记录或归档的原始输出。点任意一格，上面的生成器就会切换到这个组合。没跑过的组合一律标“未测”。', '「検証済み」は、その OS とシェルで zoxide を実際に動かし、出力を記録した組み合わせです。記録へのリンクは各テスト記録にあります。セルを選ぶと上の生成ツールに反映されます。未実行の組み合わせは「未検証」と表示します。')}</p>
            <div className="mt-6">
              <TestMatrix locale={locale} builderId="setup-builder" />
            </div>
          </section>

          <section id="zoxide-troubleshooting" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{guide.troubleshooting.title}</h2>
            <p className="max-w-3xl text-lg leading-8 text-gray-700">{guide.troubleshooting.introduction}</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {guide.troubleshooting.items.map((item, index) => (
                <article key={item.title} className="rounded-xl border border-gray-200 bg-white p-6">
                  <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-2 leading-7 text-gray-600">{item.text}</p>
                  {item.command && (
                    <code className="mt-4 block overflow-x-auto rounded-md bg-gray-100 px-3 py-2 text-sm text-gray-900">{item.command}</code>
                  )}
                  <Link href={troubleshootingGuidePaths[index]} className="mt-5 inline-block text-sm font-semibold text-blue-700 hover:text-blue-900">
                    {linkCopy.fix}
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section id="zoxide-faq" className="scroll-mt-24">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{guide.faq.title}</h2>
            <div className="divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200 bg-white">
              {guide.faq.items.map((item) => (
                <details key={item.question} className="group p-6 open:bg-gray-50">
                  <summary className="cursor-pointer text-lg font-semibold text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700">
                    {item.question}
                  </summary>
                  <p className="mt-3 max-w-3xl leading-7 text-gray-700">{item.answer}</p>
                </details>
              ))}
            </div>
            <Link href="/faq" className="mt-6 inline-block font-semibold text-blue-700 hover:text-blue-900">
              {linkCopy.faq}
            </Link>
          </section>

          <section className="rounded-2xl bg-gray-950 p-6 text-white md:p-10">
            <h2 className="text-3xl font-bold">{guide.next.title}</h2>
            <p className="mt-4 max-w-3xl leading-7 text-gray-300">{guide.next.description}</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {guide.next.links.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-xl border border-gray-700 bg-gray-900 p-5 transition-colors hover:border-blue-400 hover:bg-gray-800">
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-300">{item.description}</p>
                </Link>
              ))}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
