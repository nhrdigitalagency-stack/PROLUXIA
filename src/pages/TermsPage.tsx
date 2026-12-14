import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { siteConfig } from '../config/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';

export function TermsPage() {
  const { lang, t } = useLanguage();

  useDocumentTitle({
    title: lang === 'fr' ? "Conditions générales d'utilisation" : 'Terms of Use',
    description:
      lang === 'fr'
        ? "Conditions générales d'utilisation de la plateforme PROLUXIA Cameroun."
        : 'Terms of use for the PROLUXIA Cameroon platform.',
    path: '/cgu',
  });

  return (
    <div className="mx-auto max-w-[900px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: lang === 'fr' ? "Conditions d'utilisation" : 'Terms of Use' },
        ]}
      />

      <h1 className="font-display text-4xl font-medium text-[#141414] sm:text-5xl">
        {lang === 'fr' ? "Conditions générales d'utilisation" : 'Terms of Use'}
      </h1>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#5C5A56]">
        <p className="border border-[#B59A68]/60 bg-[#FFFFFF] p-4 text-xs text-[#141414]">
          {lang === 'fr'
            ? "Document juridique de référence adapté pour PROLUXIA Cameroun (GROUP PROLUXIA SARL). La version définitive validée par la direction juridique précise la date d'entrée en vigueur et les conditions particulières de chaque prestation."
            : 'Reference legal terms prepared for PROLUXIA Cameroon (GROUP PROLUXIA SARL). The finalized version endorsed by legal counsel specifies the effective date and service-specific conditions.'}
        </p>

        <section className="space-y-2 border-b border-[#E8E2D9] pb-6">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '1. Objet de la plateforme' : '1. Purpose of the Platform'}
          </h2>
          <p>
            {lang === 'fr'
              ? 'La plateforme PROLUXIA (proluxia-cm.com) présente des résidences sélectionnées, des véhicules avec chauffeur VIP et des prestations de conciergerie privée au Cameroun (Yaoundé, Douala, Kribi). Elle permet de préparer des demandes de réservation et de devis, ainsi que d’accéder à un espace de suivi client ou partenaire.'
              : 'The PROLUXIA platform (proluxia-cm.com) presents selected residences, VIP chauffeur-driven vehicles, and private concierge services in Cameroon (Yaoundé, Douala, Kribi). It enables visitors to prepare booking and quotation inquiries and access a client or partner tracking space.'}
          </p>
        </section>

        <section className="space-y-2 border-b border-[#E8E2D9] pb-6">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '2. Modalités de demande et confirmation' : '2. Inquiry & Confirmation Process'}
          </h2>
          <p>
            {lang === 'fr'
              ? 'Aucune demande transmise via WhatsApp ou via le formulaire en ligne ne vaut confirmation contractuelle immédiate. La disponibilité effective, le périmètre exact et la tarification en FCFA (XAF) — avec conversion indicative éventuelle en Euros (€) — sont confirmés par écrit par l’équipe PROLUXIA avant engagement.'
              : 'No inquiry sent via WhatsApp or online forms constitutes an immediate contractual confirmation. Actual availability, exact service scope, and pricing in FCFA (XAF)—with indicative EUR conversion where displayed—are confirmed in writing by the PROLUXIA team before commitment.'}
          </p>
        </section>

        <section className="space-y-2 border-b border-[#E8E2D9] pb-6">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '3. Engagements et discrétion' : '3. Commitments & Discretion'}
          </h2>
          <p>
            {lang === 'fr'
              ? 'Les résidences et véhicules sont mis à disposition dans le respect des conditions de séjour, de capacité maximale et des règles de conduite et de protocole convenues lors du devis. PROLUXIA applique un devoir strict de discrétion vis-à-vis de ses clients et délégations.'
              : 'Residences and vehicles are provided subject to stay conditions, maximum guest/passenger capacity, and agreed protocol terms. PROLUXIA upholds strict discretion for all guests and delegations.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '4. Contact & documents associés' : '4. Contact & Related Policies'}
          </h2>
          <p>
            {lang === 'fr' ? 'Pour toute question relative aux présentes conditions : ' : 'For inquiries regarding these terms: '}
            <a href={`mailto:${siteConfig.contact.emailClient}`} className="text-[#141414] underline underline-offset-4">
              {siteConfig.contact.emailClient}
            </a>
          </p>
          <div className="flex flex-wrap gap-6 pt-2 text-xs font-semibold uppercase tracking-wider text-[#141414]">
            <Link to="/mentions-legales" className="hover:text-[#8C7343]">
              {t.footer.legal}
            </Link>
            <Link to="/politique-confidentialite" className="hover:text-[#8C7343]">
              {t.footer.privacy}
            </Link>
            <Link to="/cookies" className="hover:text-[#8C7343]">
              {lang === 'fr' ? 'Politique de cookies' : 'Cookie policy'}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
