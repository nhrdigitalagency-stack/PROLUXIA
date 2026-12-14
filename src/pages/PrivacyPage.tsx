import { Breadcrumb } from '../components/ui/Breadcrumb';
import { siteConfig } from '../config/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';

export function PrivacyPage() {
  const { lang, t } = useLanguage();

  useDocumentTitle({
    title: lang === 'fr' ? 'Politique de confidentialité' : 'Privacy policy',
    description:
      lang === 'fr'
        ? 'Politique de confidentialité et traitement des demandes via WhatsApp sur PROLUXIA Cameroun.'
        : 'Privacy policy and WhatsApp inquiry handling on PROLUXIA Cameroon.',
    path: '/politique-confidentialite',
  });

  return (
    <div className="mx-auto max-w-[900px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[{ label: t.common.breadcrumbHome, to: '/' }, { label: t.footer.privacy }]}
      />

      <h1 className="font-display text-4xl font-medium text-[#141414] sm:text-5xl">
        {t.footer.privacy}
      </h1>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#5C5A56]">
        <section className="space-y-2 border-b border-[#E8E2D9] pb-6">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr'
              ? '1. Aucune collecte silencieuse ni paiement en ligne'
              : '1. No silent data collection or online payments'}
          </h2>
          <p>
            {lang === 'fr'
              ? 'La plateforme PROLUXIA ne comporte aucun système de paiement en ligne, ne collecte aucune donnée bancaire et n’exige aucune création de compte client. Aucun traceur publicitaire n’est activé par défaut.'
              : 'The PROLUXIA platform does not process online payments, does not collect banking details, and requires no user account creation. No advertising trackers are active by default.'}
          </p>
        </section>

        <section className="space-y-2 border-b border-[#E8E2D9] pb-6">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '2. Redirection vers WhatsApp' : '2. WhatsApp Redirection'}
          </h2>
          <p>
            {lang === 'fr'
              ? `Lorsque vous validez un formulaire de demande de réservation ou de contact, les informations saisies servent uniquement à composer un message pré-rempli dans votre navigateur vers le canal officiel WhatsApp de PROLUXIA (${siteConfig.contact.whatsappDisplay}). Rien n’est transmis sans votre envoi volontaire dans l’application WhatsApp.`
              : `When you submit a reservation or contact form, the entered details are used solely to prepare a pre-filled message in your browser toward PROLUXIA's official WhatsApp line (${siteConfig.contact.whatsappDisplay}). Nothing is transmitted until you manually send it in WhatsApp.`}
          </p>
        </section>

        <section className="space-y-2 border-b border-[#E8E2D9] pb-6">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '3. Préférence linguistique' : '3. Language Preference'}
          </h2>
          <p>
            {lang === 'fr'
              ? 'Seule votre préférence d’affichage linguistique (français ou anglais) est mémorisée localement dans votre navigateur afin de préserver votre confort de lecture.'
              : 'Only your interface language preference (French or English) is stored locally in your browser to preserve your reading experience.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '4. Contact confidentialité' : '4. Privacy Contact'}
          </h2>
          <p>
            {lang === 'fr'
              ? `Pour toute question relative à vos données ou à la confidentialité de vos échanges avec ${siteConfig.contact.legalEntity}, écrivez à `
              : `For any question regarding your privacy or communications with ${siteConfig.contact.legalEntity}, please write to `}
            <a href={`mailto:${siteConfig.contact.emailClient}`} className="text-[#141414] underline">
              {siteConfig.contact.emailClient}
            </a>
            .
          </p>
          <p className="border border-[#B59A68]/60 bg-[#FFFFFF] p-3 text-xs text-[#141414]">
            {lang === 'fr'
              ? '[À valider avant publication : mentions réglementaires locales applicables au Cameroun (Loi relative aux communications électroniques et protection des données personnelles).]'
              : '[To be reviewed before launch: applicable local regulatory disclosures in Cameroon.]'}
          </p>
        </section>
      </div>
    </div>
  );
}
