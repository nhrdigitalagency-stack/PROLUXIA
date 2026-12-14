import {
  Briefcase,
  Calendar,
  FileText,
  Home,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  PlusCircle,
  Settings,
  Users,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { CurrencySelector } from '../ui/CurrencySelector';

interface DashboardLayoutProps {
  sectionTitle: string;
  children: ReactNode;
}

export function DashboardLayout({ sectionTitle, children }: DashboardLayoutProps) {
  const { lang } = useLanguage();
  const { user, logout, requests } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    {
      to: '/espace-client',
      end: true,
      icon: LayoutDashboard,
      label: lang === 'fr' ? 'Tableau de bord' : 'Dashboard',
    },
    {
      to: '/espace-client/demande',
      icon: PlusCircle,
      label: lang === 'fr' ? 'Nouvelle demande' : 'New inquiry',
    },
    {
      to: '/espace-client/reservations',
      icon: FileText,
      label: lang === 'fr' ? 'Demandes & Devis' : 'Requests & Quotes',
      count: requests.length,
    },
    {
      to: '/espace-client/planning',
      icon: Calendar,
      label: lang === 'fr' ? 'Planning & Séjours' : 'Schedule & Stays',
    },
    {
      to: '/espace-client/personnel',
      icon: Users,
      label: lang === 'fr' ? 'Personnel & Intendance' : 'Staff & Stewardship',
    },
    {
      to: '/espace-client/support',
      icon: MessageSquare,
      label: lang === 'fr' ? 'Échanges & Support' : 'Messages & Support',
    },
    {
      to: '/espace-client/parametres',
      icon: Settings,
      label: lang === 'fr' ? 'Paramètres du compte' : 'Account settings',
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/connexion', { replace: true });
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-[#FAF9F6]">
      <div className="mx-auto max-w-[1320px] px-4 py-8 sm:px-8 lg:py-10">
        {/* Top bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E8E2D9] pb-6 md:flex-row md:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#66635E]">
              <Link to="/" className="hover:text-[#141414]">
                {lang === 'fr' ? 'Accueil' : 'Home'}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#8C7343] font-medium">
                {user?.role === 'partner'
                  ? lang === 'fr'
                    ? 'Espace Partenaire B2B'
                    : 'B2B Partner Space'
                  : lang === 'fr'
                    ? 'Espace Membre'
                    : 'Member Space'}
              </span>
              <span aria-hidden="true">/</span>
              <span className="text-[#141414] font-medium">{sectionTitle}</span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <h1 className="font-display text-3xl font-medium text-[#141414] sm:text-4xl">
                {sectionTitle}
              </h1>
              <span className="border border-[#E8E2D9] bg-[#FFFFFF] px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#8C7343] uppercase">
                {user?.role === 'partner'
                  ? lang === 'fr'
                    ? 'Partenaire · Marque blanche'
                    : 'Partner · White-label'
                  : lang === 'fr'
                    ? 'Client VIP'
                    : 'VIP Client'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CurrencySelector compact />
            <Link
              to="/espace-client/demande"
              className="inline-flex min-h-[42px] items-center gap-2 bg-[#141414] px-4 py-2 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase whitespace-nowrap shrink-0 transition-colors hover:bg-[#8C7343]"
            >
              <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'fr' ? 'Nouvelle demande' : 'New request'}</span>
            </Link>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-5">
              <div className="flex items-start justify-between gap-3 border-b border-[#E8E2D9] pb-4">
                <div className="min-w-0">
                  <p className="truncate font-display text-xl font-medium text-[#141414]">
                    {user?.firstName} {user?.lastName}
                  </p>
                  <p className="truncate text-xs text-[#66635E]">{user?.email}</p>
                  {user?.company && (
                    <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-[#8C7343]">
                      <Briefcase className="h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="truncate">{user.company}</span>
                    </p>
                  )}
                </div>
              </div>

              <nav
                aria-label={lang === 'fr' ? 'Navigation espace membre' : 'Member workspace navigation'}
                className="mt-4 flex flex-row gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
              >
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex min-h-[42px] items-center justify-between gap-2.5 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                          isActive
                            ? 'bg-[#141414] text-[#FAF9F6]'
                            : 'text-[#5C5A56] hover:bg-[#FAF9F6] hover:text-[#141414]'
                        }`
                      }
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      {typeof item.count === 'number' && (
                        <span className="tabular-nums text-[11px] opacity-80">{item.count}</span>
                      )}
                    </NavLink>
                  );
                })}
              </nav>

              <div className="mt-5 space-y-2 border-t border-[#E8E2D9] pt-4">
                <Link
                  to="/residences"
                  className="flex min-h-[38px] items-center gap-2 px-3 text-xs text-[#5C5A56] hover:text-[#141414]"
                >
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'fr' ? 'Catalogue résidences' : 'Residences catalog'}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex min-h-[40px] w-full cursor-pointer items-center gap-2 border border-[#E8E2D9] px-3 text-xs font-semibold tracking-wider text-[#141414] uppercase transition-colors hover:border-[#141414] hover:bg-[#FAF9F6]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'fr' ? 'Déconnexion' : 'Sign out'}</span>
                </button>
              </div>
            </div>

            {user?.isDemoAccount && (
              <div className="border border-[#B59A68]/60 bg-[#FFFFFF] p-4 text-xs leading-relaxed text-[#5C5A56]">
                <p className="font-semibold text-[#141414] uppercase tracking-wider text-[11px]">
                  {lang === 'fr' ? 'Session locale de démonstration' : 'Local demonstration session'}
                </p>
                <p className="mt-1">
                  {lang === 'fr'
                    ? 'Vos dossiers sont mémorisés localement dans ce navigateur. Pour toute confirmation officielle, finalisez l’envoi vers WhatsApp.'
                    : 'Your requests are stored locally in this browser. For official confirmation, finalize via WhatsApp.'}
                </p>
              </div>
            )}
          </aside>

          {/* Main Workspace */}
          <div className="lg:col-span-9 min-w-0 space-y-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
