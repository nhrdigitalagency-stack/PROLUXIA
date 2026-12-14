import { ArrowRight, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { AuthShell } from '../components/auth/AuthShell';
import { useAuth } from '../hooks/useAuth';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { validateLoginFields } from '../lib/authValidation';
import type { ValidationErrors } from '../lib/validation';
import type { UserRole } from '../types/auth';

export function LoginPage() {
  const { lang } = useLanguage();
  const { isAuthenticated, login, loginAsDemo } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get('redirect') || '/espace-client';

  useDocumentTitle({
    title: lang === 'fr' ? 'Connexion — Espace Membre & Partenaires' : 'Sign In — Member & Partner Portal',
    description:
      lang === 'fr'
        ? 'Accédez à votre espace client ou partenaire PROLUXIA Cameroun pour suivre vos demandes, séjours et prestations.'
        : 'Sign in to your PROLUXIA Cameroon client or partner portal to track requests, stays, and services.',
    path: '/connexion',
  });

  const [role, setRole] = useState<UserRole>('client');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={redirectTarget.startsWith('/') ? redirectTarget : '/espace-client'} replace />;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateLoginFields({ email, password }, lang);
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    login(email, role);
    navigate(redirectTarget.startsWith('/') ? redirectTarget : '/espace-client', { replace: true });
  };

  const handleDemoLogin = (demoRole: UserRole) => {
    loginAsDemo(demoRole);
    navigate(redirectTarget.startsWith('/') ? redirectTarget : '/espace-client', { replace: true });
  };

  const inputClass =
    'mt-1.5 w-full min-h-[44px] border border-[#E8E2D9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none';

  return (
    <AuthShell
      eyebrow={lang === 'fr' ? 'Espace Membre VIP & Partenaires' : 'VIP Member & Partner Space'}
      headline={
        lang === 'fr'
          ? 'Accédez à votre suivi privé et vos privilèges.'
          : 'Access your private concierge tracking and privileges.'
      }
      quote={
        lang === 'fr'
          ? 'Chaque seconde de votre séjour au Cameroun mérite la plus pure sérénité.'
          : 'Every moment of your stay in Cameroon deserves quiet precision.'
      }
      image="residence"
    >
      <div className="mx-auto max-w-[460px] space-y-7">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-[#8C7343] uppercase">
            {lang === 'fr' ? 'Authentification' : 'Sign in'}
          </p>
          <h2 className="mt-2 font-display text-3xl font-medium text-[#141414]">
            {lang === 'fr' ? 'Connexion à votre espace' : 'Sign in to your account'}
          </h2>
          <p className="mt-2 text-sm text-[#5C5A56]">
            {lang === 'fr'
              ? 'Suivez vos demandes, séjours planifiés et échanges avec notre équipe de coordination.'
              : 'Track your inquiries, scheduled stays, and coordination notes with our desk.'}
          </p>
        </div>

        {/* Account type toggle */}
        <div role="group" aria-label={lang === 'fr' ? 'Type de profil' : 'Profile type'} className="grid grid-cols-2 border border-[#E8E2D9] bg-[#FAF9F6] p-1">
          <button
            type="button"
            onClick={() => setRole('client')}
            aria-pressed={role === 'client'}
            className={`min-h-[40px] cursor-pointer px-3 text-xs font-semibold tracking-wider uppercase transition-colors ${
              role === 'client' ? 'bg-[#141414] text-[#FAF9F6]' : 'text-[#5C5A56] hover:text-[#141414]'
            }`}
          >
            {lang === 'fr' ? 'Client Privé' : 'Private Client'}
          </button>
          <button
            type="button"
            onClick={() => setRole('partner')}
            aria-pressed={role === 'partner'}
            className={`min-h-[40px] cursor-pointer px-3 text-xs font-semibold tracking-wider uppercase transition-colors ${
              role === 'partner' ? 'bg-[#141414] text-[#FAF9F6]' : 'text-[#5C5A56] hover:text-[#141414]'
            }`}
          >
            {lang === 'fr' ? 'Partenaire / B2B' : 'Partner / B2B'}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold tracking-wide text-[#141414] uppercase">
              {lang === 'fr' ? 'Adresse e-mail' : 'Email address'}
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nom@organisation.com"
              className={inputClass}
            />
            {errors.email && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.email}</p>}
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="login-password" className="block text-xs font-semibold tracking-wide text-[#141414] uppercase">
                {lang === 'fr' ? 'Mot de passe' : 'Password'}
              </label>
              <Link
                to="/mot-de-passe-oublie"
                className="text-xs font-medium text-[#8C7343] underline-offset-4 hover:underline"
              >
                {lang === 'fr' ? 'Mot de passe oublié ?' : 'Forgot password?'}
              </Link>
            </div>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full min-h-[44px] border border-[#E8E2D9] bg-[#FAF9F6] py-2.5 pr-11 pl-3.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword
                    ? lang === 'fr'
                      ? 'Masquer le mot de passe'
                      : 'Hide password'
                    : lang === 'fr'
                      ? 'Afficher le mot de passe'
                      : 'Show password'
                }
                className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center text-[#5C5A56] hover:text-[#141414]"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-xs text-[#9E2A2B]">{errors.password}</p>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase transition-colors hover:bg-[#8C7343] disabled:opacity-60"
          >
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lang === 'fr' ? 'Se connecter' : 'Sign in'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        {/* Honest Demo Workspace Access */}
        <div className="border border-[#E8E2D9] bg-[#FAF9F6] p-5 space-y-3">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8C7343]" aria-hidden="true" />
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#141414] uppercase">
                {lang === 'fr' ? 'Aperçu immédiat — Mode démonstration' : 'Instant Preview — Demo Mode'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C5A56]">
                {lang === 'fr'
                  ? 'Explorez le tableau de bord client ou partenaire avec des dossiers d’exemple locaux (aucune transmission serveur).'
                  : 'Explore the client or partner dashboard with local sample dossiers (no server transmission).'}
              </p>
            </div>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => handleDemoLogin('client')}
              className="min-h-[42px] cursor-pointer border border-[#141414] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold tracking-wider text-[#141414] uppercase transition-colors hover:bg-[#141414] hover:text-[#FAF9F6]"
            >
              {lang === 'fr' ? 'Démo Client VIP' : 'VIP Client Demo'}
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('partner')}
              className="min-h-[42px] cursor-pointer border border-[#B59A68] bg-[#FFFFFF] px-3 py-2 text-xs font-semibold tracking-wider text-[#8C7343] uppercase transition-colors hover:bg-[#B59A68] hover:text-[#141414]"
            >
              {lang === 'fr' ? 'Démo Partenaire B2B' : 'Partner B2B Demo'}
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-[#5C5A56]">
          {lang === 'fr' ? 'Pas encore de compte membre ? ' : "Don't have a member account yet? "}
          <Link
            to="/inscription"
            className="font-semibold text-[#141414] underline underline-offset-4 hover:text-[#8C7343]"
          >
            {lang === 'fr' ? 'Créer un accès' : 'Create an account'}
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
