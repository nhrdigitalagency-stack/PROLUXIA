import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { AuthShell } from '../components/auth/AuthShell';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { siteConfig } from '../config/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { validateForgotPasswordFields } from '../lib/authValidation';
import type { ValidationErrors } from '../lib/validation';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function ForgotPasswordPage() {
  const { lang } = useLanguage();

  useDocumentTitle({
    title: lang === 'fr' ? 'Récupération d’accès — PROLUXIA' : 'Reset Access — PROLUXIA',
    description:
      lang === 'fr'
        ? 'Assistance et réinitialisation d’accès pour votre espace membre PROLUXIA.'
        : 'Access assistance and password recovery for your PROLUXIA member portal.',
    path: '/mot-de-passe-oublie',
  });

  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateForgotPasswordFields({ email }, lang);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
  };

  const supportWhatsAppUrl = buildWhatsAppUrl(
    lang === 'fr'
      ? `Bonjour Proluxia, je souhaite obtenir une assistance pour réinitialiser l'accès à mon espace membre (${email || 'adresse non précisée'}).`
      : `Hello Proluxia, I need assistance resetting access to my member account (${email || 'email not specified'}).`
  );

  return (
    <AuthShell
      eyebrow={lang === 'fr' ? "Récupération d'accès" : 'Account recovery'}
      headline={
        lang === 'fr'
          ? 'Retrouvez votre espace membre en toute confidentialité.'
          : 'Recover access to your member portal securely.'
      }
      quote={
        lang === 'fr'
          ? 'La protection et la confidentialité de vos dossiers guident chacun de nos protocoles.'
          : 'Confidentiality and client care guide every protocol we maintain.'
      }
      image="hero"
    >
      <div className="mx-auto max-w-[460px] space-y-6">
        <Link
          to="/connexion"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#5C5A56] uppercase hover:text-[#141414]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{lang === 'fr' ? 'Retour à la connexion' : 'Back to sign in'}</span>
        </Link>

        <div>
          <h2 className="font-display text-3xl font-medium text-[#141414]">
            {lang === 'fr' ? 'Mot de passe oublié' : 'Forgot your password?'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5C5A56]">
            {lang === 'fr'
              ? 'Indiquez votre adresse e-mail. Dans cette version frontend sans serveur d’authentification actif, notre équipe vous accompagne également directement par WhatsApp ou e-mail.'
              : 'Enter your email address. In this frontend preview without an active mail server, our coordination team can also assist you directly via WhatsApp or email.'}
          </p>
        </div>

        {submitted ? (
          <div className="space-y-4 border border-[#E8E2D9] bg-[#FAF9F6] p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1D7A46]" aria-hidden="true" />
              <div className="space-y-2 text-sm text-[#141414]">
                <p className="font-semibold">
                  {lang === 'fr' ? 'Demande enregistrée localement' : 'Request recorded locally'}
                </p>
                <p className="text-xs leading-relaxed text-[#5C5A56]">
                  {lang === 'fr'
                    ? `Aucun e-mail automatique n’est expédié en mode démonstration pour ${email}. Pour rétablir un accès officiel ou utiliser la prévisualisation, contactez notre équipe ou utilisez le mode démonstration sur la page de connexion.`
                    : `No automated email is dispatched in demo mode for ${email}. To restore an official account or preview the dashboard, contact our desk or use the demo sign-in on the login page.`}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
              <a
                href={supportWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#141414] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp Support</span>
              </a>
              <Link
                to="/connexion"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center border border-[#141414] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#141414] hover:text-[#FAF9F6]"
              >
                {lang === 'fr' ? 'Page connexion' : 'Sign in page'}
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="fp-email" className="block text-xs font-semibold tracking-wide text-[#141414] uppercase">
                {lang === 'fr' ? 'Adresse e-mail du compte' : 'Account email address'}
              </label>
              <input
                id="fp-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nom@organisation.com"
                className="mt-1.5 w-full min-h-[44px] border border-[#E8E2D9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.email}</p>}
            </div>

            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
            >
              {lang === 'fr' ? 'Demander la réinitialisation' : 'Request reset'}
            </button>

            <p className="text-xs text-[#66635E]">
              {lang === 'fr' ? 'Assistance directe : ' : 'Direct support: '}
              <a href={`mailto:${siteConfig.contact.emailClient}`} className="text-[#141414] underline">
                {siteConfig.contact.emailClient}
              </a>
            </p>
          </form>
        )}
      </div>
    </AuthShell>
  );
}
