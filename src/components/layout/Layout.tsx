import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { FloatingWhatsAppButton } from '../whatsapp/FloatingWhatsAppButton';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#141414]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#141414] focus:px-4 focus:py-2 focus:text-sm focus:text-[#FAF9F6]"
      >
        Aller au contenu principal
      </a>
      <Header />
      <main id="main-content" className={`flex-1 ${isHome ? '' : 'pt-16 sm:pt-20'}`}>
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
