import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Layout } from './components/layout/Layout';
import { AuthProvider } from './hooks/useAuth';
import { CurrencyProvider } from './hooks/useCurrency';
import { LanguageProvider } from './hooks/useLanguage';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const MembershipPage = lazy(() =>
  import('./pages/MembershipPage').then((m) => ({ default: m.MembershipPage }))
);
const ResidencesPage = lazy(() =>
  import('./pages/ResidencesPage').then((m) => ({ default: m.ResidencesPage }))
);
const ResidenceDetailPage = lazy(() =>
  import('./pages/ResidenceDetailPage').then((m) => ({ default: m.ResidenceDetailPage }))
);
const VehiclesPage = lazy(() =>
  import('./pages/VehiclesPage').then((m) => ({ default: m.VehiclesPage }))
);
const VehicleDetailPage = lazy(() =>
  import('./pages/VehicleDetailPage').then((m) => ({ default: m.VehicleDetailPage }))
);
const ConciergePage = lazy(() =>
  import('./pages/ConciergePage').then((m) => ({ default: m.ConciergePage }))
);
const ConciergeDetailPage = lazy(() =>
  import('./pages/ConciergeDetailPage').then((m) => ({ default: m.ConciergeDetailPage }))
);
const TravelPage = lazy(() =>
  import('./pages/TravelPage').then((m) => ({ default: m.TravelPage }))
);
const EventsPage = lazy(() =>
  import('./pages/EventsPage').then((m) => ({ default: m.EventsPage }))
);
const JournalPage = lazy(() =>
  import('./pages/JournalPage').then((m) => ({ default: m.JournalPage }))
);
const PressPage = lazy(() => import('./pages/PressPage').then((m) => ({ default: m.PressPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const CareersPage = lazy(() =>
  import('./pages/CareersPage').then((m) => ({ default: m.CareersPage }))
);
const ReservationPage = lazy(() =>
  import('./pages/ReservationPage').then((m) => ({ default: m.ReservationPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FaqPage = lazy(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })));
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const PrivacyPage = lazy(() =>
  import('./pages/PrivacyPage').then((m) => ({ default: m.PrivacyPage }))
);
const CookiesPage = lazy(() =>
  import('./pages/CookiesPage').then((m) => ({ default: m.CookiesPage }))
);
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() =>
  import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const ForgotPasswordPage = lazy(() =>
  import('./pages/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage }))
);
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-[#FAF9F6] text-xs tracking-[0.2em] text-[#66635E] uppercase">
      PROLUXIA
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <CurrencyProvider>
        <AuthProvider>
          <BrowserRouter>
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route element={<Layout />}>
                  <Route path="/" element={<HomePage />} />

                  {/* Services hub & proluxia-cm.com sub-routes */}
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/services/proprietes" element={<ResidencesPage />} />
                  <Route path="/services/vehicules" element={<VehiclesPage />} />
                  <Route path="/services/conciergerie" element={<ConciergePage />} />
                  <Route
                    path="/services/evenements"
                    element={<Navigate to="/evenements" replace />}
                  />
                  <Route
                    path="/services/assistance-administrative"
                    element={<Navigate to="/conciergerie/accueil-aeroport-protocole-vip" replace />}
                  />
                  <Route path="/services/:slug" element={<ConciergeDetailPage />} />

                  {/* Membership (Private & Corporate — Quintessentially parity) */}
                  <Route path="/adhesion" element={<MembershipPage />} />
                  <Route path="/membership" element={<MembershipPage />} />
                  <Route path="/private-membership" element={<MembershipPage />} />
                  <Route path="/corporate" element={<MembershipPage />} />

                  {/* Residences & Estates */}
                  <Route path="/residences" element={<ResidencesPage />} />
                  <Route path="/residences/:slug" element={<ResidenceDetailPage />} />
                  <Route path="/proprietes" element={<ResidencesPage />} />
                  <Route path="/properties" element={<ResidencesPage />} />
                  <Route path="/estates" element={<ResidencesPage />} />

                  {/* Vehicles */}
                  <Route path="/vehicules" element={<VehiclesPage />} />
                  <Route path="/vehicules/:slug" element={<VehicleDetailPage />} />
                  <Route path="/vehicles" element={<VehiclesPage />} />

                  {/* Concierge, Travel, Events, Journal */}
                  <Route path="/conciergerie" element={<ConciergePage />} />
                  <Route path="/conciergerie/:slug" element={<ConciergeDetailPage />} />
                  <Route path="/voyages" element={<TravelPage />} />
                  <Route path="/travel" element={<TravelPage />} />
                  <Route path="/evenements" element={<EventsPage />} />
                  <Route path="/events" element={<EventsPage />} />
                  <Route path="/experiences" element={<EventsPage />} />
                  <Route path="/journal" element={<JournalPage />} />
                  <Route path="/noted" element={<JournalPage />} />
                  <Route path="/journal/:slug" element={<JournalPage />} />

                  {/* Institutional, Press, Careers & Conversion */}
                  <Route path="/a-propos" element={<AboutPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/carrieres" element={<CareersPage />} />
                  <Route path="/careers" element={<CareersPage />} />
                  <Route path="/presse" element={<PressPage />} />
                  <Route path="/press" element={<PressPage />} />
                  <Route path="/reservation" element={<ReservationPage />} />
                  <Route path="/quote" element={<ReservationPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/faq" element={<FaqPage />} />

                  {/* Legal & Policies */}
                  <Route path="/mentions-legales" element={<LegalPage />} />
                  <Route path="/cgu" element={<TermsPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/politique-confidentialite" element={<PrivacyPage />} />
                  <Route path="/confidentialite" element={<PrivacyPage />} />
                  <Route path="/privacy-policy" element={<PrivacyPage />} />
                  <Route path="/cookies" element={<CookiesPage />} />

                  {/* Auth routes (FR + EN aliases) */}
                  <Route path="/connexion" element={<LoginPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/inscription" element={<RegisterPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/mot-de-passe-oublie" element={<ForgotPasswordPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />

                  {/* Client & Partner Dashboard routes */}
                  <Route
                    path="/espace-client/*"
                    element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/user/*"
                    element={
                      <ProtectedRoute>
                        <DashboardPage />
                      </ProtectedRoute>
                    }
                  />

                  <Route path="*" element={<NotFoundPage />} />
                </Route>
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AuthProvider>
      </CurrencyProvider>
    </LanguageProvider>
  );
}
