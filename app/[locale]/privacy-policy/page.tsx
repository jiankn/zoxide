import { getTranslations, setRequestLocale } from 'next-intl/server';
import { generateMultilingualMetadata } from '@/lib/seo/metadata';
import Breadcrumbs from '@/components/Breadcrumbs/Breadcrumbs';
import AdsterraPreferences from '@/components/Adsterra/AdsterraPreferences';

type LegalSection = {
  title: string;
  content: string | string[];
};

type LegalSectionMap = Record<string, LegalSection>;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations('seo');
  const tPrivacy = await getTranslations('privacyPolicy');
  return generateMultilingualMetadata(
    locale,
    '/privacy-policy',
    {
      title: t('titles.privacyPolicy'),
      description: tPrivacy('description'),
      keywords: t('legal'),
    }
  );
}

export default async function PrivacyPolicyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('privacyPolicy');
  const tCommon = await getTranslations('common');
  const sections = t.raw('sections') as LegalSectionMap;
  const sectionEntries = Object.entries(sections);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <Breadcrumbs locale={locale} path="/privacy-policy" currentLabel={t('title')} />
      <main className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {t('title')}
          </h1>
          <p className="text-sm text-gray-600 mb-6">
            {t('lastUpdated')}
          </p>
        </div>

        <section className="prose prose-lg max-w-none">
          {sectionEntries.map(([key, section]) => (
            <div key={key} className="mb-8">
              <h2>{section.title}</h2>
              {Array.isArray(section.content) ? (
                <ul>
                  {section.content.map((item, idx) => (
                    <li key={idx} dangerouslySetInnerHTML={{ __html: item }} />
                  ))}
                </ul>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: section.content }} />
              )}
            </div>
          ))}
        </section>
        <section id="adsterra-settings" className="scroll-mt-24 space-y-3 rounded-md border border-rule p-4">
          <h2 className="text-xl font-bold text-ink">{tCommon('adsterra.settings')}</h2>
          <AdsterraPreferences showStatus />
        </section>
      </main>
    </div>
  );
}

