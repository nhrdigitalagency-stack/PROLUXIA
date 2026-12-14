import { Menu, User, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useCurrency } from '../../hooks/useCurrency';
import { useLanguage } from '../../hooks/useLanguage';
import { ProluxiaLogo } from '../ui/ProluxiaLogo';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const openBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        openBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const transparentMode = isHome && !isScrolled;

  const navItems = [
    { to: '/services', label: t.nav.services },
    { to: '/adhesion', label: t.nav.membership },
    { to: '/residences', label: t.nav.residences },
    { to: '/vehicules', label: t.nav.vehicles },
    { to: '/voyages', label: t.nav.travel },
    { to: '/journal', label: t.nav.journal },
    { to: '/contact', label: t.nav.contact },
  ];

  const mobileNavItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/services', label: t.nav.services },
    { to: '/adhesion', label: t.nav.membership },
    { to: '/residences', label: t.nav.residences },
    { to: '/vehicules', label: t.nav.vehicles },
    { to: '/conciergerie', label: t.nav.concierge },
    { to: '/voyages', label: t.nav.travel },
    { to: '/evenements', label: t.nav.events },
    { to: '/journal', label: t.nav.journal },
    { to: '/a-propos', label: t.nav.about },
    { to: '/carrieres', label: t.nav.careers },
    { to: '/presse', label: t.nav.press },
    { to: '/faq', label: t.nav.faq },
    { to: '/contact', label: t.nav.contact },
  ];

  const accountTarget = isAuthenticated ? '/espace-client' : '/connexion';
  const accountLabel = isAuthenticated
    ? user?.firstName
      ? `${t.nav.dashboard}`
      : t.nav.dashboard
    : t.nav.login;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          transparentMode
            ? 'bg-gradient-to-b from-[#141414]/80 to-transparent text-[#FAF9F6]'
            : 'border-b border-[#E8E2D9] bg-[#FAF9F6]/98 text-[#141414]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-4 sm:h-20 sm:px-8">
          <Link
            to="/"
            className="whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
            aria-label="PROLUXIA — Accueil"
          >
            <ProluxiaLogo variant={transparentMode ? 'light' : 'dark'} />
          </Link>

          <nav
            aria-label={lang === 'fr' ? 'Navigation principale' : 'Main navigation'}
            className="hidden items-center gap-4 xl:gap-6 lg:flex"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors xl:text-sm ${
                    transparentMode
                      ? isActive
                        ? 'text-[#B59A68]'
                        : 'text-[#FAF9F6]/90 hover:text-[#FAF9F6]'
                      : isActive
                        ? 'text-[#8C7343]'
                        : 'text-[#141414]/80 hover:text-[#141414]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-px bg-[#B59A68]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={lang === 'fr' ? 'Sélecteur de devise' : 'Currency selector'}
              className={`hidden items-center border text-xs font-medium xl:inline-flex ${
                transparentMode
                  ? 'border-[#FAF9F6]/25 text-[#FAF9F6]'
                  : 'border-[#E8E2D9] text-[#141414]'
              }`}
            >
              <button
                type="button"
                onClick={() => setCurrency('XAF')}
                aria-pressed={currency === 'XAF'}
                className={`min-h-[36px] px-2 whitespace-nowrap transition-colors cursor-pointer ${
                  currency === 'XAF'
                    ? transparentMode
                      ? 'bg-[#FAF9F6] text-[#141414]'
                      : 'bg-[#141414] text-[#FAF9F6]'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                XAF
              </button>
              <button
                type="button"
                onClick={() => setCurrency('EUR')}
                aria-pressed={currency === 'EUR'}
                className={`min-h-[36px] px-2 whitespace-nowrap transition-colors cursor-pointer ${
                  currency === 'EUR'
                    ? transparentMode
                      ? 'bg-[#FAF9F6] text-[#141414]'
                      : 'bg-[#141414] text-[#FAF9F6]'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                EUR
              </button>
            </div>

            <div
              role="group"
              aria-label={lang === 'fr' ? 'Choix de langue' : 'Language selector'}
              className={`hidden items-center border text-xs font-medium sm:inline-flex ${
                transparentMode
                  ? 'border-[#FAF9F6]/25 text-[#FAF9F6]'
                  : 'border-[#E8E2D9] text-[#141414]'
              }`}
            >
              <button
                type="button"
                onClick={() => setLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`min-h-[36px] px-2 transition-colors cursor-pointer ${
                  lang === 'fr'
                    ? transparentMode
                      ? 'bg-[#FAF9F6] text-[#141414]'
                      : 'bg-[#141414] text-[#FAF9F6]'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[36px] px-2 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? transparentMode
                      ? 'bg-[#FAF9F6] text-[#141414]'
                      : 'bg-[#141414] text-[#FAF9F6]'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                EN
              </button>
            </div>

            <Link
              to={accountTarget}
              className={`hidden min-h-[38px] items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors sm:inline-flex ${
                transparentMode
                  ? 'border-[#FAF9F6]/30 text-[#FAF9F6] hover:border-[#B59A68] hover:text-[#B59A68]'
                  : 'border-[#E8E2D9] text-[#141414] hover:border-[#141414]'
              }`}
            >
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{accountLabel}</span>
            </Link>

            <Link
              to="/reservation"
              className={`hidden min-h-[38px] items-center justify-center px-4 py-1.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 transition-colors sm:inline-flex ${
                transparentMode
                  ? 'bg-[#B59A68] text-[#141414] hover:bg-[#C6AC7A]'
                  : 'bg-[#141414] text-[#FAF9F6] hover:bg-[#2B2927]'
              }`}
            >
              {t.nav.book}
            </Link>

            <button
              ref={openBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={t.nav.menuOpen}
              className={`inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden ${
                transparentMode
                  ? 'border-[#FAF9F6]/30 text-[#FAF9F6]'
                  : 'border-[#E8E2D9] text-[#141414]'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'fr' ? 'Menu mobile' : 'Mobile menu'}
          className="fixed inset-0 z-50 flex flex-col bg-[#141414] text-[#FAF9F6] lg:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-[#FAF9F6]/12 px-4 sm:px-8">
            <Link to="/" onClick={() => setMobileOpen(false)}>
              <ProluxiaLogo variant="light" />
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openBtnRef.current?.focus();
              }}
              aria-label={t.nav.menuClose}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#FAF9F6]/20 text-[#FAF9F6]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-6">
            <ul className="space-y-0.5">
              {mobileNavItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={'end' in item ? item.end : false}
                    className={({ isActive }) =>
                      `block border-b border-[#FAF9F6]/10 py-3.5 font-display text-2xl transition-colors ${
                        isActive ? 'text-[#B59A68]' : 'text-[#FAF9F6] hover:text-[#B59A68]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between border border-[#FAF9F6]/15 p-1">
                <button
                  type="button"
                  onClick={() => setCurrency('XAF')}
                  className={`min-h-[42px] flex-1 text-xs font-semibold tracking-wider uppercase ${
                    currency === 'XAF' ? 'bg-[#B59A68] text-[#141414]' : 'text-[#FAF9F6]/80'
                  }`}
                >
                  FCFA (XAF)
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency('EUR')}
                  className={`min-h-[42px] flex-1 text-xs font-semibold tracking-wider uppercase ${
                    currency === 'EUR' ? 'bg-[#B59A68] text-[#141414]' : 'text-[#FAF9F6]/80'
                  }`}
                >
                  Euros (€)
                </button>
              </div>

              <div className="flex items-center justify-between border border-[#FAF9F6]/15 p-1">
                <button
                  type="button"
                  onClick={() => setLang('fr')}
                  className={`min-h-[42px] flex-1 text-xs font-semibold tracking-wider uppercase ${
                    lang === 'fr' ? 'bg-[#B59A68] text-[#141414]' : 'text-[#FAF9F6]/80'
                  }`}
                >
                  Français
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`min-h-[42px] flex-1 text-xs font-semibold tracking-wider uppercase ${
                    lang === 'en' ? 'bg-[#B59A68] text-[#141414]' : 'text-[#FAF9F6]/80'
                  }`}
                >
                  English
                </button>
              </div>

              <Link
                to={accountTarget}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 border border-[#FAF9F6]/30 px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase"
              >
                <User className="h-4 w-4" aria-hidden="true" />
                <span>{accountLabel}</span>
              </Link>

              <Link
                to="/reservation"
                className="flex min-h-[46px] w-full items-center justify-center bg-[#B59A68] px-6 py-3 text-xs font-semibold tracking-wider text-[#141414] uppercase"
              >
                {t.nav.book}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
