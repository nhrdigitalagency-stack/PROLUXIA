import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AuthShell } from '../components/auth/AuthShell';
import { useAuth } from '../hooks/useAuth';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { validateRegisterFields } from '../lib/authValidation';
import type { ValidationErrors } from '../lib/validation';
import type { UserRole } from '../types/auth';

export function RegisterPage() {
  const { lang } = useLanguage();
  const { isAuthenticated, register } = useAuth();
  const navigate = useNavigate();

  useDocumentTitle({
    title: lang === 'fr' ? 'Création de compte — PROLUXIA' : 'Create Account — PROLUXIA',
    description:
      lang === 'fr'
        ? 'Créez un accès client ou partenaire PROLUXIA pour préparer et suivre vos demandes de résidences, véhicules et conciergerie.'
        : 'Create a PROLUXIA client or partner account to prepare and track residences, vehicles, and concierge requests.',
    path: '/inscription',
  });

  const [role, setRole] = useState<UserRole>('client');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});

  if (isAuthenticated) {
    return <Navigate to="/espace-client" replace />;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateRegisterFields(
      { firstName, lastName, email, phone, password, confirmPassword, acceptedPrivacy },
      lang
    );
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    register({
      firstName,
      lastName,
      email,
      phone,
      company: company || undefined,
      role,
    });
    navigate('/espace-client', { replace: true });
  };

  const inputClass =
    'mt-1.5 w-full min-h-[44px] border border-[#E8E2D9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none';
  const labelClass = 'block text-xs font-semibold tracking-wide text-[#141414] uppercase';

  return (
    <AuthShell
      eyebrow={lang === 'fr' ? 'Rejoindre PROLUXIA' : 'Join PROLUXIA'}
      headline={
        lang === 'fr'
          ? 'Une conciergerie structurée pour vos séjours et missions.'
          : 'Structured private concierge for your stays and missions.'
      }
      quote={
        lang === 'fr'
          ? 'Préparez vos demandes en toute discrétion, au Cameroun comme depuis l’international.'
          : 'Prepare every request with discretion, in Cameroon and internationally.'
      }
      image="concierge"
    >
      <div className="mx-auto max-w-[500px] space-y-6">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8C7343] uppercase">
            {lang === 'fr' ? 'Inscription' : 'Registration'}
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium text-[#141414]">
            {lang === 'fr' ? 'Créer un compte membre' : 'Create a member account'}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-[#5C5A56]">
            {lang === 'fr'
              ? 'Session locale de démonstration prête pour connexion serveur ultérieure. Aucun compte n’est obligatoire pour réserver par WhatsApp.'
              : 'Local demonstration session ready for future server integration. No account is required to book via WhatsApp.'}
          </p>
        </div>

        <div role="group" aria-label={lang === 'fr' ? 'Type de compte' : 'Account type'} className="grid grid-cols-2 border border-[#E8E2D9] bg-[#FAF9F6] p-1">
          <button
            type="button"
            onClick={() => setRole('client')}
            aria-pressed={role === 'client'}
            className={`min-h-[40px] cursor-pointer px-3 text-xs font-semibold tracking-wider uppercase ${
              role === 'client' ? 'bg-[#141414] text-[#FAF9F6]' : 'text-[#5C5A56]'
            }`}
          >
            {lang === 'fr' ? 'Client / Voyageur' : 'Private Client'}
          </button>
          <button
            type="button"
            onClick={() => setRole('partner')}
            aria-pressed={role === 'partner'}
            className={`min-h-[40px] cursor-pointer px-3 text-xs font-semibold tracking-wider uppercase ${
              role === 'partner' ? 'bg-[#141414] text-[#FAF9F6]' : 'text-[#5C5A56]'
            }`}
          >
            {lang === 'fr' ? 'Partenaire / B2B' : 'Partner / B2B'}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-first" className={labelClass}>
                {lang === 'fr' ? 'Prénom *' : 'First name *'}
              </label>
              <input
                id="reg-first"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className={inputClass}
              />
              {errors.firstName && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.firstName}</p>}
            </div>

            <div>
              <label htmlFor="reg-last" className={labelClass}>
                {lang === 'fr' ? 'Nom *' : 'Last name *'}
              </label>
              <input
                id="reg-last"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className={inputClass}
              />
              {errors.lastName && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.lastName}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-email" className={labelClass}>
                {lang === 'fr' ? 'E-mail *' : 'Email *'}
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
              {errors.email && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="reg-phone" className={labelClass}>
                {lang === 'fr' ? 'Téléphone / WhatsApp *' : 'Phone / WhatsApp *'}
              </label>
              <input
                id="reg-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+237 ..."
                className={inputClass}
              />
              {errors.phone && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.phone}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="reg-company" className={labelClass}>
              {role === 'partner'
                ? lang === 'fr'
                  ? 'Organisation / Agence (recommandé)'
                  : 'Organization / Agency'
                : lang === 'fr'
                  ? 'Société / Organisation (facultatif)'
                  : 'Company / Organization (optional)'}
            </label>
            <input
              id="reg-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-pass" className={labelClass}>
                {lang === 'fr' ? 'Mot de passe (8+ car.) *' : 'Password (8+ chars) *'}
              </label>
              <div className="relative mt-1.5">
                <input
                  id="reg-pass"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full min-h-[44px] border border-[#E8E2D9] bg-[#FAF9F6] py-2.5 pr-10 pl-3.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label={lang === 'fr' ? 'Basculer la visibilité' : 'Toggle password visibility'}
                  className="absolute inset-y-0 right-0 flex w-10 cursor-pointer items-center justify-center text-[#5C5A56]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.password}</p>}
            </div>

            <div>
              <label htmlFor="reg-confirm" className={labelClass}>
                {lang === 'fr' ? 'Confirmation *' : 'Confirm password *'}
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={inputClass}
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-[#9E2A2B]">{errors.confirmPassword}</p>
              )}
            </div>
          </div>

          <label className="flex cursor-pointer items-start gap-3 border border-[#E8E2D9] bg-[#FAF9F6] p-3.5 text-xs leading-relaxed text-[#5C5A56]">
            <input
              type="checkbox"
              checked={acceptedPrivacy}
              onChange={(e) => setAcceptedPrivacy(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#141414]"
            />
            <span>
              {lang === 'fr' ? "J'accepte la " : 'I accept the '}
              <Link to="/politique-confidentialite" className="font-semibold text-[#141414] underline">
                {lang === 'fr' ? 'politique de confidentialité' : 'privacy policy'}
              </Link>
              {lang === 'fr' ? ' et les ' : ' and the '}
              <Link to="/cgu" className="font-semibold text-[#141414] underline">
                {lang === 'fr' ? "conditions d'utilisation" : 'terms of use'}
              </Link>
              .
            </span>
          </label>
          {errors.acceptedPrivacy && (
            <p className="text-xs text-[#9E2A2B]">{errors.acceptedPrivacy}</p>
          )}

          <button
            type="submit"
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343]"
          >
            <span>{lang === 'fr' ? 'Créer mon espace membre' : 'Create my member space'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <p className="text-center text-sm text-[#5C5A56]">
          {lang === 'fr' ? 'Déjà inscrit ? ' : 'Already have an account? '}
          <Link to="/connexion" className="font-semibold text-[#141414] underline underline-offset-4 hover:text-[#8C7343]">
            {lang === 'fr' ? 'Se connecter' : 'Sign in'}
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
