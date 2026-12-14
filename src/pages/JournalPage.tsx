import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { SafeImage } from '../components/ui/SafeImage';
import { getJournalArticleBySlug, journalArticles } from '../data/journal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';

export function JournalPage() {
  const { slug } = useParams<{ slug?: string }>();
  const { lang, pick, t } = useLanguage();
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'residences' | 'mobility' | 'lifestyle'>('all');

  const selectedArticle = slug ? getJournalArticleBySlug(slug) : undefined;

  useDocumentTitle({
    title: selectedArticle
      ? `${pick(selectedArticle.title)} — Journal PROLUXIA`
      : lang === 'fr'
        ? 'Journal & Regards — PROLUXIA Cameroun'
        : 'Journal & Insights — PROLUXIA Cameroon',
    description: selectedArticle
      ? pick(selectedArticle.excerpt)
      : lang === 'fr'
        ? 'Notes éditoriales sur l’architecture résidentielle, la mobilité protocolaire et l’art de recevoir à Yaoundé, Douala et Kribi.'
        : 'Editorial briefs on residential architecture, protocol mobility, and private hospitality in Yaoundé, Douala, and Kribi.',
    path: slug ? `/journal/${slug}` : '/journal',
  });

  if (selectedArticle) {
    return (
      <div className="mx-auto max-w-[920px] px-4 py-12 sm:px-8 lg:py-16">
        <Breadcrumb
          items={[
            { label: t.common.breadcrumbHome, to: '/' },
            { label: 'Journal', to: '/journal' },
            { label: pick(selectedArticle.title) },
          ]}
        />

        <article className="space-y-8">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider text-[#8C7343] uppercase">
              <span>{pick(selectedArticle.categoryLabel)}</span>
              <span>·</span>
              <span>{pick(selectedArticle.readTime)}</span>
            </div>
            <h1 className="font-display text-4xl leading-tight font-medium text-[#141414] sm:text-5xl">
              {pick(selectedArticle.title)}
            </h1>
            <p className="text-base leading-relaxed text-[#5C5A56]">
              {pick(selectedArticle.excerpt)}
            </p>
          </header>

          <SafeImage asset={selectedArticle.media} aspectClassName="aspect-[16/9]" priority showDemoBadge />

          <div className="space-y-6 border-b border-[#E8E2D9] pb-10 text-base leading-relaxed text-[#141414]/90">
            {selectedArticle.paragraphs.map((p, i) => (
              <p key={i}>{pick(p)}</p>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:text-[#8C7343]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Retour au Journal' : 'Back to Journal'}</span>
            </Link>

            <Link
              to="/reservation"
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#141414] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
            >
              <span>{lang === 'fr' ? 'Planifier un séjour' : 'Plan a stay'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    );
  }

  const visibleArticles = journalArticles.filter(
    (a) => categoryFilter === 'all' || a.category === categoryFilter
  );

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: 'Journal' },
        ]}
      />

      <header className="max-w-3xl border-b border-[#E8E2D9] pb-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
          {lang === 'fr' ? 'Publication éditoriale' : 'Editorial Notes'}
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
          Journal PROLUXIA
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
          {lang === 'fr'
            ? 'Regards et repères pratiques sur l’hospitalité privée, les quartiers d’affaires de Yaoundé et Douala et la mobilité avec chauffeur au Cameroun.'
            : 'Editorial notes and practical guidance on private hospitality, Yaoundé and Douala prime districts, and chauffeur mobility in Cameroon.'}
        </p>
      </header>

      <div className="mt-8 flex flex-wrap gap-2">
        {(
          [
            { key: 'all', label: lang === 'fr' ? 'Tous les dossiers' : 'All articles' },
            { key: 'residences', label: lang === 'fr' ? 'Architecture & Résidences' : 'Architecture & Estates' },
            { key: 'mobility', label: lang === 'fr' ? 'Mobilité & Protocole' : 'Mobility & Protocol' },
            { key: 'lifestyle', label: lang === 'fr' ? 'Art de recevoir & B2B' : 'Hospitality & B2B' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setCategoryFilter(tab.key)}
            className={`min-h-[40px] cursor-pointer border px-4 py-2 text-xs font-semibold tracking-wider uppercase ${
              categoryFilter === tab.key
                ? 'border-[#141414] bg-[#141414] text-[#FAF9F6]'
                : 'border-[#E8E2D9] bg-[#FFFFFF] text-[#5C5A56] hover:border-[#B59A68]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-3">
        {visibleArticles.map((article) => (
          <article
            key={article.id}
            className="group flex flex-col justify-between border border-[#E8E2D9] bg-[#FFFFFF] transition-colors hover:border-[#B59A68]"
          >
            <div>
              <Link to={`/journal/${article.slug}`} className="block">
                <SafeImage asset={article.media} aspectClassName="aspect-[16/10]" hoverZoom />
              </Link>
              <div className="p-6">
                <p className="text-[11px] font-semibold tracking-wider text-[#8C7343] uppercase">
                  {pick(article.categoryLabel)} · {pick(article.readTime)}
                </p>
                <h2 className="mt-2 font-display text-2xl font-medium text-[#141414]">
                  <Link
                    to={`/journal/${article.slug}`}
                    className="transition-colors hover:text-[#8C7343]"
                  >
                    {pick(article.title)}
                  </Link>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">
                  {pick(article.excerpt)}
                </p>
              </div>
            </div>
            <div className="border-t border-[#E8E2D9] px-6 py-4">
              <Link
                to={`/journal/${article.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:text-[#8C7343]"
              >
                <span>{lang === 'fr' ? 'Lire l’article' : 'Read article'}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
