import { Mail } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { siteConfig } from '../config/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function PressPage() {
  const { lang, t } = useLanguage();

  useDocumentTitle({
    title: lang === 'fr' ? 'Presse & Médias — PROLUXIA Cameroun' : 'Press & Media — PROLUXIA Cameroon',
    description:
      lang === 'fr'
        ? 'Informations officielles et contacts presse de PROLUXIA Cameroun (GROUP PROLUXIA SARL).'
        : 'Official corporate profile and press contacts for PROLUXIA Cameroon (GROUP PROLUXIA SARL).',
    path: '/presse',
  });

  const pressWaUrl = buildWhatsAppUrl(
    lang === 'fr'
      ? 'Bonjour Proluxia, je vous contacte pour une demande presse ou institutionnelle concernant GROUP PROLUXIA SARL.'
      : 'Hello Proluxia, contacting you regarding a press or institutional inquiry for GROUP PROLUXIA SARL.'
  );

  return (
    <div className="mx-auto max-w-[960px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: lang === 'fr' ? 'Presse & Médias' : 'Press & Media' },
        ]}
      />

      <header className="border-b border-[#E8E2D9] pb-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
          GROUP PROLUXIA SARL
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
          {lang === 'fr' ? 'Espace Presse & Informations officielles' : 'Press & Official Profile'}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
          {lang === 'fr'
            ? 'Repères vérifiés à destination des journalistes, institutions et partenaires souhaitant présenter les activités de PROLUXIA Cameroun.'
            : 'Verified corporate facts for journalists, institutions, and partners covering PROLUXIA Cameroon.'}
        </p>
      </header>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section className="border border-[#E8E2D9] bg-[#FFFFFF] p-7 space-y-4">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? 'Identité officielle' : 'Corporate Identity'}
          </h2>
          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-xs font-semibold text-[#66635E] uppercase">
                {lang === 'fr' ? 'Raison sociale' : 'Legal entity'}
              </dt>
              <dd className="text-[#141414]">{siteConfig.contact.legalEntity}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#66635E] uppercase">
                {lang === 'fr' ? 'Direction' : 'Managing Director'}
              </dt>
              <dd className="text-[#141414]">{siteConfig.contact.directorName}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#66635E] uppercase">
                {lang === 'fr' ? 'Villes d’opération (Cameroun)' : 'Cameroon Operations'}
              </dt>
              <dd className="text-[#141414]">{siteConfig.contact.cameroonCities.join(' · ')}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[#66635E] uppercase">
                {lang === 'fr' ? 'Bureau International' : 'International Desk'}
              </dt>
              <dd className="text-[#141414]">{siteConfig.contact.canadaAddress}</dd>
            </div>
          </dl>
        </section>

        <section className="border border-[#E8E2D9] bg-[#FFFFFF] p-7 space-y-5">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? 'Contacts presse & dossier média' : 'Media & Press Inquiries'}
          </h2>
          <p className="text-sm leading-relaxed text-[#5C5A56]">
            {lang === 'fr'
              ? 'Pour recevoir les visuels officiels haute définition, le logo vectoriel ou solliciter une interview, contactez notre direction :'
              : 'To request official high-resolution assets, vector branding, or interview scheduling, contact our desk:'}
          </p>
          <div className="space-y-3">
            <a
              href={`mailto:${siteConfig.contact.emailPartners}`}
              className="flex min-h-[44px] items-center gap-2.5 border border-[#E8E2D9] bg-[#FAF9F6] px-4 py-2.5 text-sm font-medium text-[#141414] hover:border-[#B59A68]"
            >
              <Mail className="h-4 w-4 text-[#8C7343]" aria-hidden="true" />
              <span>{siteConfig.contact.emailPartners}</span>
            </a>
            <a
              href={pressWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center gap-2 bg-[#141414] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>{siteConfig.contact.whatsappDisplay}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
