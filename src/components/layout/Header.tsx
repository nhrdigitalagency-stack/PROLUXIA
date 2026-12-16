import { ArrowRight, Menu, User, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { siteConfig } from '../../config/site';
import { useAuth } from '../../hooks/useAuth';
import { useCurrency } from '../../hooks/useCurrency';
import { useLanguage } from '../../hooks/useLanguage';
import { buildGeneralWhatsAppMessage, buildWhatsAppUrl } from '../../lib/whatsapp';
import { ProluxiaLogo } from '../ui/ProluxiaLogo';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { currency, setCurrency } = useCurrency();
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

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
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!drawerOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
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
  }, [drawerOpen]);

  const transparentMode = isHome && !isScrolled;

  const leftNavItems = [
    { to: '/adhesion', label: t.nav.membership },
    { to: '/residences', label: t.nav.residences },
    { to: '/vehicules', label: t.nav.vehicles },
  ];

  const rightNavItems = [
    { to: '/conciergerie', label: t.nav.concierge },
    { to: '/journal', label: t.nav.journal },
  ];

  const drawerDivisions = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/adhesion', label: t.nav.membership },
    { to: '/services', label: t.nav.services },
    { to: '/residences', label: t.nav.residences },
    { to: '/vehicules', label: t.nav.vehicles },
    { to: '/conciergerie', label: t.nav.concierge },
    { to: '/voyages', label: t.nav.travel },
    { to: '/evenements', label: t.nav.events },
  ];

  const drawerMaison = [
    { to: '/journal', label: t.nav.journal },
    { to: '/a-propos', label: t.nav.about },
    { to: '/carrieres', label: t.nav.careers },
    { to: '/presse', label: t.nav.press },
    { to: '/faq', label: t.nav.faq },
    { to: '/contact', label: t.nav.contact },
  ];

  const accountTarget = isAuthenticated ? '/espace-client' : '/connexion';
  const accountLabel = isAuthenticated ? t.nav.dashboard : t.nav.login;
  const whatsappUrl = buildWhatsAppUrl(buildGeneralWhatsAppMessage(lang));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          transparentMode
            ? 'bg-gradient-to-b from-[#0B0B0B]/75 to-transparent text-[#FFFFFF]'
            : 'border-b border-[#E5E3DD] bg-[#FFFFFF]/98 text-[#0B0B0B]'
        }`}
      >
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:h-20 sm:px-8 lg:px-10">
          {/* Left Zone: Editorial Menu Trigger + Core Links */}
          <div className="flex items-center gap-6">
            <button
              ref={openBtnRef}
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="editorial-nav-drawer"
              aria-label={t.nav.menuOpen}
              className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-[11px] font-medium tracking-[0.22em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                transparentMode
                  ? 'text-[#FFFFFF] hover:text-[#B89B5E]'
                  : 'text-[#0B0B0B] hover:text-[#856B3A]'
              }`}
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Menu</span>
            </button>

            <nav
              aria-label={lang === 'fr' ? 'Navigation principale gauche' : 'Primary navigation left'}
              className="hidden items-center gap-6 lg:flex"
            >
              {leftNavItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `relative py-1 text-[11px] font-medium tracking-[0.18em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                      transparentMode
                        ? isActive
                          ? 'text-[#B89B5E]'
                          : 'text-[#FFFFFF]/85 hover:text-[#FFFFFF]'
                        : isActive
                          ? 'text-[#856B3A]'
                          : 'text-[#0B0B0B]/75 hover:text-[#0B0B0B]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-0.5 h-px bg-[#B89B5E]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* Center Zone: Centered Quintessentially-Style Wordmark */}
          <Link
            to="/"
            className="justify-self-center whitespace-nowrap shrink-0 focus-visible:outline-offset-4"
            aria-label="PROLUXIA — Accueil"
          >
            <ProluxiaLogo variant={transparentMode ? 'light' : 'dark'} showMark={false} />
          </Link>

          {/* Right Zone: Secondary Link + Unboxed Currency/Lang + Account + Primary Inquiry */}
          <div className="flex items-center justify-end gap-4 xl:gap-5">
            <nav
              aria-label={lang === 'fr' ? 'Navigation principale droite' : 'Primary navigation right'}
              className="hidden items-center gap-5 xl:flex"
            >
              {rightNavItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `relative py-1 text-[11px] font-medium tracking-[0.18em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                      transparentMode
                        ? isActive
                          ? 'text-[#B89B5E]'
                          : 'text-[#FFFFFF]/85 hover:text-[#FFFFFF]'
                        : isActive
                          ? 'text-[#856B3A]'
                          : 'text-[#0B0B0B]/75 hover:text-[#0B0B0B]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            {/* Unboxed minimalist currency & language toggles accessible from lg upward */}
            <div className="hidden items-center gap-2.5 text-[11px] font-medium tracking-[0.14em] uppercase whitespace-nowrap shrink-0 lg:flex">
              <div
                role="group"
                aria-label={lang === 'fr' ? 'Sélecteur de devise' : 'Currency selector'}
                className="flex items-center gap-1"
              >
                <button
                  type="button"
                  onClick={() => setCurrency('XAF')}
                  aria-pressed={currency === 'XAF'}
                  className={`cursor-pointer transition-opacity ${
                    currency === 'XAF' ? 'opacity-100 underline underline-offset-4' : 'opacity-55 hover:opacity-100'
                  }`}
                >
                  XAF
                </button>
                <span aria-hidden="true" className="opacity-35">
                  /
                </span>
                <button
                  type="button"
                  onClick={() => setCurrency('EUR')}
                  aria-pressed={currency === 'EUR'}
                  className={`cursor-pointer transition-opacity ${
                    currency === 'EUR' ? 'opacity-100 underline underline-offset-4' : 'opacity-55 hover:opacity-100'
                  }`}
                >
                  €
                </button>
              </div>

              <span aria-hidden="true" className="opacity-25">
                ·
              </span>

              <div
                role="group"
                aria-label={lang === 'fr' ? 'Choix de langue' : 'Language selector'}
                className="flex items-center gap-1"
              >
                <button
                  type="button"
                  onClick={() => setLang('fr')}
                  aria-pressed={lang === 'fr'}
                  className={`cursor-pointer transition-opacity ${
                    lang === 'fr' ? 'opacity-100 underline underline-offset-4' : 'opacity-55 hover:opacity-100'
                  }`}
                >
                  FR
                </button>
                <span aria-hidden="true" className="opacity-35">
                  /
                </span>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`cursor-pointer transition-opacity ${
                    lang === 'en' ? 'opacity-100 underline underline-offset-4' : 'opacity-55 hover:opacity-100'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <Link
              to={accountTarget}
              className={`hidden items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors sm:inline-flex ${
                transparentMode
                  ? 'text-[#FFFFFF]/85 hover:text-[#B89B5E]'
                  : 'text-[#0B0B0B]/80 hover:text-[#856B3A]'
              }`}
            >
              <User className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{accountLabel}</span>
            </Link>

            <Link
              to="/reservation"
              className={`inline-flex min-h-[38px] items-center justify-center border px-4 py-1.5 text-[11px] font-medium tracking-[0.2em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                transparentMode
                  ? 'border-[#FFFFFF] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B0B0B]'
                  : 'border-[#0B0B0B] bg-[#0B0B0B] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0B0B0B]'
              }`}
            >
              {t.nav.book}
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Screen Quintessentially Obsidian Editorial Directory Drawer */}
      {drawerOpen && (
        <div
          id="editorial-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'fr' ? 'Répertoire PROLUXIA' : 'PROLUXIA Directory'}
          className="fixed inset-0 z-50 flex flex-col bg-[#0B0B0B] text-[#FFFFFF]"
        >
          <div className="mx-auto flex h-16 w-full max-w-[1380px] items-center justify-between border-b border-[#FFFFFF]/12 px-4 sm:h-20 sm:px-8">
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                openBtnRef.current?.focus();
              }}
              aria-label={t.nav.menuClose}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#FFFFFF] uppercase hover:text-[#B89B5E]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>{t.common.close}</span>
            </button>

            <Link to="/" onClick={() => setDrawerOpen(false)}>
              <ProluxiaLogo variant="light" showMark={false} />
            </Link>

            <Link
              to="/reservation"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex min-h-[38px] items-center border border-[#FFFFFF] px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase hover:bg-[#FFFFFF] hover:text-[#0B0B0B]"
            >
              {t.nav.book}
            </Link>
          </div>

          <nav className="mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between overflow-y-auto px-4 py-10 sm:px-8 lg:py-14">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B89B5E] uppercase">
                  {lang === 'fr' ? 'Univers & Divisions' : 'Divisions & Services'}
                </p>
                <ul className="mt-6 space-y-1 border-t border-[#FFFFFF]/12 pt-4">
                  {drawerDivisions.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={'end' in item ? item.end : false}
                        className={({ isActive }) =>
                          `flex items-center justify-between border-b border-[#FFFFFF]/10 py-3 font-display text-2xl transition-colors sm:text-3xl ${
                            isActive ? 'text-[#B89B5E] italic' : 'text-[#FFFFFF] hover:text-[#B89B5E]'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#B89B5E] uppercase">
                  {lang === 'fr' ? 'La Maison PROLUXIA' : 'The House'}
                </p>
                <ul className="mt-6 space-y-1 border-t border-[#FFFFFF]/12 pt-4">
                  {drawerMaison.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          `block border-b border-[#FFFFFF]/10 py-3 font-display text-2xl transition-colors ${
                            isActive ? 'text-[#B89B5E] italic' : 'text-[#FFFFFF]/85 hover:text-[#B89B5E]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col justify-between space-y-8 border-t border-[#FFFFFF]/12 pt-6 lg:col-span-3 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
                <div className="space-y-6">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B89B5E] uppercase">
                      {lang === 'fr' ? 'Devise affichée' : 'Display Currency'}
                    </p>
                    <div className="mt-3 grid grid-cols-2 border border-[#FFFFFF]/20 p-1">
                      <button
                        type="button"
                        onClick={() => setCurrency('XAF')}
                        className={`min-h-[40px] cursor-pointer text-xs font-semibold tracking-wider uppercase ${
                          currency === 'XAF' ? 'bg-[#FFFFFF] text-[#0B0B0B]' : 'text-[#FFFFFF]/75'
                        }`}
                      >
                        FCFA (XAF)
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrency('EUR')}
                        className={`min-h-[40px] cursor-pointer text-xs font-semibold tracking-wider uppercase ${
                          currency === 'EUR' ? 'bg-[#FFFFFF] text-[#0B0B0B]' : 'text-[#FFFFFF]/75'
                        }`}
                      >
                        Euros (€)
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#B89B5E] uppercase">
                      {lang === 'fr' ? 'Langue' : 'Language'}
                    </p>
                    <div className="mt-3 grid grid-cols-2 border border-[#FFFFFF]/20 p-1">
                      <button
                        type="button"
                        onClick={() => setLang('fr')}
                        className={`min-h-[40px] cursor-pointer text-xs font-semibold tracking-wider uppercase ${
                          lang === 'fr' ? 'bg-[#FFFFFF] text-[#0B0B0B]' : 'text-[#FFFFFF]/75'
                        }`}
                      >
                        Français
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`min-h-[40px] cursor-pointer text-xs font-semibold tracking-wider uppercase ${
                          lang === 'en' ? 'bg-[#FFFFFF] text-[#0B0B0B]' : 'text-[#FFFFFF]/75'
                        }`}
                      >
                        English
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 border-t border-[#FFFFFF]/12 pt-6">
                  <Link
                    to={accountTarget}
                    onClick={() => setDrawerOpen(false)}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#FFFFFF]/30 px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#FFFFFF] uppercase hover:border-[#B89B5E] hover:text-[#B89B5E]"
                  >
                    <User className="h-4 w-4" aria-hidden="true" />
                    <span>{accountLabel}</span>
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center border border-[#B89B5E] bg-[#B89B5E] px-5 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#0B0B0B] uppercase hover:bg-[#FFFFFF]"
                  >
                    {siteConfig.contact.whatsappDisplay}
                  </a>
                </div>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
