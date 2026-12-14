import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { SafeImage } from '../components/ui/SafeImage';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { mediaRegistry } from '../data/media';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';

export function AboutPage() {
  const { lang, t } = useLanguage();
  const waUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  useDocumentTitle({
    title: lang === 'fr' ? 'À propos de PROLUXIA' : 'About PROLUXIA',
    description:
      lang === 'fr'
        ? 'Présentation de GROUP PROLUXIA SARL : vision, valeurs, résidences sélectionnées, mobilité VIP et conciergerie privée au Cameroun.'
        : 'About GROUP PROLUXIA SARL: vision, values, curated residences, VIP mobility, and private concierge in Cameroon.',
    path: '/a-propos',
  });

  const values =
    lang === 'fr'
      ? [
          {
            title: 'Discrétion & confidentialité',
            text: 'Respect rigoureux de la vie privée de nos clients, dirigeants, délégations et partenaires.',
          },
          {
            title: 'Interlocuteur unique',
            text: 'Une coordination fluide réunissant hébergement, chauffeur VIP et intendance sous une seule responsabilité.',
          },
          {
            title: 'Clarté des engagements',
            text: 'Disponibilité, périmètre d’intervention et tarifs en FCFA reconfirmés avant toute validation.',
          },
          {
            title: 'Partenariat en marque blanche',
            text: 'Collaboration souple permettant à nos partenaires professionnels de conserver la relation directe avec leurs clients.',
          },
        ]
      : [
          {
            title: 'Discretion & confidentiality',
            text: 'Strict respect for the privacy of guests, executives, delegations, and corporate partners.',
          },
          {
            title: 'Single point of contact',
            text: 'Seamless coordination bringing accommodation, VIP chauffeur mobility, and stewardship together.',
          },
          {
            title: 'Clear commitments',
            text: 'Availability, service scope, and XAF rates reconfirmed in writing prior to any booking confirmation.',
          },
          {
            title: 'White-label partnership',
            text: 'Flexible B2B coordination allowing partner teams to retain their direct client relationship.',
          },
        ];

  return (
    <div>
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
        <Breadcrumb
          items={[{ label: t.common.breadcrumbHome, to: '/' }, { label: t.nav.about }]}
        />

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
              GROUP PROLUXIA SARL · Yaoundé & Douala
            </p>
            <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
              {lang === 'fr'
                ? 'Une nouvelle définition du service personnalisé au Cameroun.'
                : 'A refined standard of bespoke service in Cameroon.'}
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#5C5A56]">
              {lang === 'fr'
                ? 'PROLUXIA accompagne les voyageurs exigeants, dirigeants, organisations internationales et partenaires entre Yaoundé, Douala et Kribi. Notre maison réunit trois expertises complémentaires : la sélection de résidences de standing, la mobilité avec chauffeur VIP et la conciergerie privée.'
                : 'PROLUXIA supports discerning travelers, executives, international organizations, and partners across Yaoundé, Douala, and Kribi. Our house brings together three complementary disciplines: curated residences, VIP chauffeur mobility, and private concierge stewardship.'}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
              {lang === 'fr'
                ? 'Animée par une exigence internationale et appuyée par une représentation au Canada, notre équipe privilégie l’efficacité discrète, la ponctualité et la clarté à chaque étape.'
                : 'Guided by international hospitality standards and supported by an office in Canada, our team prioritizes quiet efficiency, punctuality, and transparency at every step.'}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-3">
              <SafeImage
                asset={mediaRegistry.conciergeTable}
                aspectClassName="aspect-[4/3]"
                showDemoBadge
              />
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <section className="border-t border-[#E8E2D9] bg-[#FFFFFF] py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
          <h2 className="font-display text-3xl font-medium text-[#141414] sm:text-4xl">
            {lang === 'fr' ? 'Philosophie & engagements' : 'Philosophy & commitments'}
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val, idx) => (
              <div key={idx} className="border border-[#E8E2D9] bg-[#FAF9F6] p-6">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#8C7343]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#141414]">
                  {val.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">{val.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#141414] py-20 text-[#FAF9F6]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-8 px-4 sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-medium sm:text-4xl">
              {lang === 'fr'
                ? 'Échanger avec notre direction et notre équipe'
                : 'Connect with our advisory team'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#E8E2D9]/80">
              {lang === 'fr'
                ? 'Pour un séjour individuel, une délégation ou un accord partenaire, contactez-nous directement sur WhatsApp.'
                : 'For private stays, delegations, or corporate partnerships, reach us directly on WhatsApp.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#B59A68] px-7 py-3 text-xs font-semibold tracking-wider text-[#141414] uppercase"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#141414]" />
              <span>{t.home.finalCtaButton}</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex min-h-[48px] items-center border border-[#FAF9F6]/30 px-7 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:border-[#FAF9F6]"
            >
              {t.nav.contact}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
