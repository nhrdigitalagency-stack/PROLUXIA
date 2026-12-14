import { siteConfig } from '../../config/site';
import { useLanguage } from '../../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsAppButton() {
  const { lang } = useLanguage();
  const href = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));
  const label =
    lang === 'fr'
      ? `Contacter PROLUXIA sur WhatsApp (${siteConfig.contact.whatsappDisplay})`
      : `Contact PROLUXIA on WhatsApp (${siteConfig.contact.whatsappDisplay})`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 items-center gap-2.5 bg-[#25D366] px-4 text-[#141414] shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#22C35E] focus-visible:ring-2 focus-visible:ring-[#141414] sm:bottom-6 sm:right-6"
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#141414]" />
      <span className="hidden text-xs font-semibold tracking-wide whitespace-nowrap sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
