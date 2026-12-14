import { Breadcrumb } from '../components/ui/Breadcrumb';
import { siteConfig } from '../config/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';

export function LegalPage() {
  const { lang, t } = useLanguage();

  useDocumentTitle({
    title: lang === 'fr' ? 'Mentions légales' : 'Legal notice',
    description:
      lang === 'fr'
        ? 'Mentions légales de PROLUXIA Cameroun (GROUP PROLUXIA SARL).'
        : 'Legal notice for PROLUXIA Cameroon (GROUP PROLUXIA SARL).',
    path: '/mentions-legales',
  });

  return (
    <div className="mx-auto max-w-[900px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[{ label: t.common.breadcrumbHome, to: '/' }, { label: t.footer.legal }]}
      />

      <h1 className="font-display text-4xl font-medium text-[#141414] sm:text-5xl">
        {t.footer.legal}
      </h1>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#5C5A56]">
        <section className="space-y-2 border-b border-[#E8E2D9] pb-6">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '1. Éditeur du site' : '1. Website Publisher'}
          </h2>
          <p>
            <strong className="text-[#141414]">{siteConfig.contact.legalEntity}</strong> — PROLUXIA Cameroun
          </p>
          <p>
            {lang === 'fr' ? 'Direction / Représentant légal : ' : 'Managing Director: '}
            {siteConfig.contact.directorName}
          </p>
          <p>
            {lang === 'fr' ? 'Zones d’activité : ' : 'Primary operations: '}
            Yaoundé & Douala, Cameroun · {lang === 'fr' ? 'Représentation internationale : ' : 'International office: '}
            {siteConfig.contact.canadaAddress}
          </p>
          <p>
            Email : {siteConfig.contact.emailClient} · WhatsApp : {siteConfig.contact.whatsappDisplay}
          </p>
          <p>
            {lang === 'fr' ? 'Hébergement : ' : 'Hosting provider: '}
            Hostinger International Ltd., 61 Lordou Vironos Street, 6023 Larnaca, Chypre.
          </p>
          <p className="border border-[#B59A68]/60 bg-[#FFFFFF] p-3 text-xs text-[#141414]">
            {lang === 'fr'
              ? '[À compléter et valider par l’entreprise avant publication : forme juridique exacte, capital, numéro RCCM, numéro de contribuable (NIU) et adresse complète du siège social au Cameroun.]'
              : '[To be completed and verified by the company before launch: legal capital, RCCM registration number, tax ID (NIU), and full Cameroon registered office address.]'}
          </p>
        </section>

        <section className="space-y-2 border-b border-[#E8E2D9] pb-6">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '2. Nature des informations et tarifs' : '2. Information & Pricing'}
          </h2>
          <p>
            {lang === 'fr'
              ? 'Les descriptions, disponibilités et tarifs publics exprimés en FCFA (XAF) sur cette plateforme sont indicatifs et doivent être reconfirmés par écrit par l’équipe PROLUXIA avant toute réservation définitive.'
              : 'Descriptions, availability, and public rates in FCFA (XAF) displayed on this platform are indicative and must be reconfirmed in writing by the PROLUXIA team prior to any final reservation.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '3. Propriété intellectuelle' : '3. Intellectual Property'}
          </h2>
          <p>
            {lang === 'fr'
              ? 'La marque PROLUXIA, son emblème et les contenus rédactionnels sont la propriété de GROUP PROLUXIA SARL. Toute reproduction non autorisée est interdite.'
              : 'The PROLUXIA trademark, emblem, and editorial contents belong to GROUP PROLUXIA SARL. Unauthorized reproduction is prohibited.'}
          </p>
        </section>
      </div>
    </div>
  );
}
