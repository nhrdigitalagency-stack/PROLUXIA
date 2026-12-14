import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { siteConfig } from '../config/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';

export function CookiesPage() {
  const { lang, t } = useLanguage();

  useDocumentTitle({
    title: lang === 'fr' ? 'Politique de cookies' : 'Cookie Policy',
    description:
      lang === 'fr'
        ? 'Utilisation des cookies et du stockage local sur la plateforme PROLUXIA Cameroun.'
        : 'Cookie and local storage usage on the PROLUXIA Cameroon platform.',
    path: '/cookies',
  });

  return (
    <div className="mx-auto max-w-[900px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: lang === 'fr' ? 'Cookies' : 'Cookies' },
        ]}
      />

      <h1 className="font-display text-4xl font-medium text-[#141414] sm:text-5xl">
        {lang === 'fr' ? 'Politique de cookies & stockage local' : 'Cookies & Local Storage Policy'}
      </h1>

      <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#5C5A56]">
        <section className="space-y-2 border-b border-[#E8E2D9] pb-6">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '1. Absence de traceurs publicitaires' : '1. No Advertising Trackers'}
          </h2>
          <p>
            {lang === 'fr'
              ? 'Conformément aux engagements de confidentialité et de sobriété de PROLUXIA, cette plateforme n’active aucun traceur publicitaire, pixel de reciblage tiers ou régie marketing par défaut.'
              : 'In keeping with PROLUXIA’s privacy and minimalism standards, this platform deploys no advertising trackers, third-party retargeting pixels, or marketing telemetry by default.'}
          </p>
        </section>

        <section className="space-y-2 border-b border-[#E8E2D9] pb-6">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr'
              ? '2. Préférences techniques strictement nécessaires'
              : '2. Strictly Necessary Technical Preferences'}
          </h2>
          <p>
            {lang === 'fr'
              ? 'Le navigateur mémorise uniquement les choix nécessaires au fonctionnement de votre interface : langue active (FR / EN), devise d’affichage (FCFA / EUR) et, si vous choisissez d’utiliser l’espace membre en démonstration, la session associée.'
              : 'Your browser stores only essential preferences needed for the interface: active language (FR / EN), display currency (XAF / EUR), and, if you choose to sign into the demonstration member space, your local session state.'}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-2xl font-medium text-[#141414]">
            {lang === 'fr' ? '3. Maîtrise et réinitialisation' : '3. Control & Clearing'}
          </h2>
          <p>
            {lang === 'fr'
              ? 'Vous pouvez supprimer ces données à tout moment depuis les paramètres de votre navigateur ou en vous déconnectant de votre espace client. Contact : '
              : 'You can clear these preferences anytime via your browser settings or by signing out of the client space. Contact: '}
            <a href={`mailto:${siteConfig.contact.emailClient}`} className="text-[#141414] underline underline-offset-4">
              {siteConfig.contact.emailClient}
            </a>
          </p>
          <div className="flex flex-wrap gap-6 pt-2 text-xs font-semibold uppercase tracking-wider text-[#141414]">
            <Link to="/politique-confidentialite" className="hover:text-[#8C7343]">
              {t.footer.privacy}
            </Link>
            <Link to="/cgu" className="hover:text-[#8C7343]">
              {lang === 'fr' ? "Conditions d'utilisation" : 'Terms of Use'}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
