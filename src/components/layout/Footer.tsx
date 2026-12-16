import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';
import { useAuth } from '../../hooks/useAuth';
import { useCurrency } from '../../hooks/useCurrency';
import { useLanguage } from '../../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../../lib/whatsapp';
import { ProluxiaLogo } from '../ui/ProluxiaLogo';
import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon';

export function Footer() {
  const { lang, setLang, t } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const { isAuthenticated } = useAuth();
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  return (
    <footer className="border-t border-[#FFFFFF]/12 bg-[#0B0B0B] text-[#FFFFFF]">
      <div className="mx-auto max-w-[1380px] px-4 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <Link to="/" className="inline-block">
              <ProluxiaLogo variant="light" showMark={false} />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#FFFFFF]/70">
              {t.footer.tagline}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#FFFFFF]/35 px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B0B0B]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>{siteConfig.contact.whatsappDisplay}</span>
            </a>

            <div className="flex flex-wrap items-center gap-4 pt-2 text-[11px] tracking-[0.16em] text-[#FFFFFF]/65 uppercase">
              <button
                type="button"
                onClick={() => setCurrency(currency === 'XAF' ? 'EUR' : 'XAF')}
                className="cursor-pointer underline underline-offset-4 hover:text-[#FFFFFF]"
              >
                {currency === 'XAF' ? 'Devise : FCFA (XAF)' : 'Currency: EUR (€)'}
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
                className="cursor-pointer underline underline-offset-4 hover:text-[#FFFFFF]"
              >
                {lang === 'fr' ? 'Français / EN' : 'English / FR'}
              </button>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-2">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-[#B89B5E] uppercase">
              {t.footer.navigation}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/75">
              <li>
                <Link to="/" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/journal" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.journal}
                </Link>
              </li>
              <li>
                <Link to="/carrieres" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.careers}
                </Link>
              </li>
              <li>
                <Link to="/presse" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.press}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-[#B89B5E] uppercase">
              {t.footer.services}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#FFFFFF]/75">
              <li>
                <Link to="/adhesion" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.membership}
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/residences" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.residences}
                </Link>
              </li>
              <li>
                <Link to="/vehicules" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.vehicles}
                </Link>
              </li>
              <li>
                <Link to="/voyages" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.travel}
                </Link>
              </li>
              <li>
                <Link to="/evenements" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.events}
                </Link>
              </li>
              <li>
                <Link to="/conciergerie" className="transition-colors hover:text-[#FFFFFF]">
                  {t.nav.concierge}
                </Link>
              </li>
              <li>
                <Link
                  to={isAuthenticated ? '/espace-client' : '/connexion'}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {isAuthenticated ? t.nav.dashboard : t.nav.login}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4 lg:col-span-3">
            <h2 className="font-sans text-[11px] font-semibold tracking-[0.22em] text-[#B89B5E] uppercase">
              {t.footer.contact}
            </h2>
            <ul className="space-y-3 text-sm text-[#FFFFFF]/80">
              <li>
                <span className="block text-xs text-[#FFFFFF]/50">
                  {lang === 'fr' ? 'Réservations WhatsApp' : 'WhatsApp Bookings'}
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-colors hover:text-[#B89B5E]"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#FFFFFF]/50">Email</span>
                <a
                  href={`mailto:${siteConfig.contact.emailClient}`}
                  className="break-all transition-colors hover:text-[#B89B5E]"
                >
                  {siteConfig.contact.emailClient}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#FFFFFF]/50">
                  {lang === 'fr' ? 'Cameroun & International' : 'Cameroon & International'}
                </span>
                <span className="block tabular-nums text-xs text-[#FFFFFF]/75">
                  {siteConfig.contact.secondaryPhoneCameroon} · {siteConfig.contact.internationalPhoneCanada}
                </span>
              </li>
              <li className="text-xs text-[#FFFFFF]/60">Yaoundé · Douala · Kribi</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#FFFFFF]/12 pt-8 text-xs text-[#FFFFFF]/55 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {siteConfig.verifiedSocials.map((social) => (
              <a
                key={social.url}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FFFFFF]"
              >
                {social.label}
              </a>
            ))}
            <Link to="/mentions-legales" className="transition-colors hover:text-[#FFFFFF]">
              {t.footer.legal}
            </Link>
            <Link to="/cgu" className="transition-colors hover:text-[#FFFFFF]">
              {t.footer.terms}
            </Link>
            <Link to="/politique-confidentialite" className="transition-colors hover:text-[#FFFFFF]">
              {t.footer.privacy}
            </Link>
            <Link to="/cookies" className="transition-colors hover:text-[#FFFFFF]">
              {t.footer.cookies}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
