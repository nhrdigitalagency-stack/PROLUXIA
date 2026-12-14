import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/site';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../../lib/whatsapp';
import { ProluxiaLogo } from '../ui/ProluxiaLogo';
import { WhatsAppIcon } from '../whatsapp/WhatsAppIcon';

export function Footer() {
  const { lang, t } = useLanguage();
  const { isAuthenticated } = useAuth();
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  return (
    <footer className="border-t border-[#E8E2D9] bg-[#141414] text-[#FAF9F6]">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-block">
              <ProluxiaLogo variant="light" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#E8E2D9]/80">
              {t.footer.tagline}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#B59A68]/60 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:border-[#B59A68] hover:bg-[#B59A68] hover:text-[#141414]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>{siteConfig.contact.whatsappDisplay}</span>
            </a>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#B59A68] uppercase">
              {t.footer.navigation}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#E8E2D9]/85">
              <li>
                <Link to="/" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/journal" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.journal}
                </Link>
              </li>
              <li>
                <Link to="/carrieres" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.careers}
                </Link>
              </li>
              <li>
                <Link to="/presse" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.press}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.faq}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#B59A68] uppercase">
              {t.footer.services}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#E8E2D9]/85">
              <li>
                <Link to="/services" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.services}
                </Link>
              </li>
              <li>
                <Link to="/adhesion" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.membership}
                </Link>
              </li>
              <li>
                <Link to="/residences" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.residences}
                </Link>
              </li>
              <li>
                <Link to="/vehicules" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.vehicles}
                </Link>
              </li>
              <li>
                <Link to="/voyages" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.travel}
                </Link>
              </li>
              <li>
                <Link to="/evenements" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.events}
                </Link>
              </li>
              <li>
                <Link to="/conciergerie" className="transition-colors hover:text-[#B59A68]">
                  {t.nav.concierge}
                </Link>
              </li>
              <li>
                <Link
                  to={isAuthenticated ? '/espace-client' : '/connexion'}
                  className="transition-colors hover:text-[#B59A68]"
                >
                  {isAuthenticated ? t.nav.dashboard : t.nav.login}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-[#B59A68] uppercase">
              {t.footer.contact}
            </h2>
            <ul className="space-y-3 text-sm text-[#E8E2D9]/85">
              <li>
                <span className="block text-xs text-[#E8E2D9]/60">
                  {lang === 'fr' ? 'Réservations WhatsApp' : 'WhatsApp Bookings'}
                </span>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums transition-colors hover:text-[#B59A68]"
                >
                  {siteConfig.contact.whatsappDisplay}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#E8E2D9]/60">Email</span>
                <a
                  href={`mailto:${siteConfig.contact.emailClient}`}
                  className="break-all transition-colors hover:text-[#B59A68]"
                >
                  {siteConfig.contact.emailClient}
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#E8E2D9]/60">
                  {lang === 'fr' ? 'Cameroun & International' : 'Cameroon & International'}
                </span>
                <span className="block tabular-nums text-xs text-[#E8E2D9]/80">
                  {siteConfig.contact.secondaryPhoneCameroon} · {siteConfig.contact.internationalPhoneCanada}
                </span>
              </li>
              <li className="text-xs text-[#E8E2D9]/70">Yaoundé · Douala · Kribi</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FAF9F6]/12 pt-8 text-xs text-[#E8E2D9]/65 sm:flex-row sm:items-center">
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
                className="transition-colors hover:text-[#FAF9F6]"
              >
                {social.label}
              </a>
            ))}
            <Link to="/mentions-legales" className="transition-colors hover:text-[#FAF9F6]">
              {t.footer.legal}
            </Link>
            <Link to="/cgu" className="transition-colors hover:text-[#FAF9F6]">
              {t.footer.terms}
            </Link>
            <Link to="/politique-confidentialite" className="transition-colors hover:text-[#FAF9F6]">
              {t.footer.privacy}
            </Link>
            <Link to="/cookies" className="transition-colors hover:text-[#FAF9F6]">
              {t.footer.cookies}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
