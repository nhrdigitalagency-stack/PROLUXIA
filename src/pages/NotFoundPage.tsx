import { Link } from 'react-router-dom';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../lib/whatsapp';

export function NotFoundPage() {
  const { lang } = useLanguage();
  const waUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  useDocumentTitle({
    title: '404',
    description:
      lang === 'fr' ? 'Page introuvable sur PROLUXIA Cameroun.' : 'Page not found on PROLUXIA Cameroon.',
    path: '/404',
  });

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-[780px] flex-col items-center justify-center px-4 py-20 text-center sm:px-8">
      <p className="text-xs font-semibold tracking-[0.25em] text-[#8C7343] uppercase">404</p>
      <h1 className="mt-4 font-display text-4xl font-medium text-[#141414] sm:text-6xl">
        {lang === 'fr' ? 'Cette page n’existe pas.' : 'This page cannot be found.'}
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5C5A56]">
        {lang === 'fr'
          ? 'L’adresse demandée a été déplacée ou est incorrecte. Accédez directement à nos univers ou contactez notre équipe.'
          : 'The requested URL may have moved or is incorrect. Navigate directly to our services or contact our desk.'}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center justify-center bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
        >
          {lang === 'fr' ? 'Retour à l’accueil' : 'Back to home'}
        </Link>
        <Link
          to="/residences"
          className="inline-flex min-h-[44px] items-center justify-center border border-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#141414] hover:text-[#FAF9F6]"
        >
          {lang === 'fr' ? 'Résidences' : 'Residences'}
        </Link>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#141414] hover:text-[#FAF9F6]"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
