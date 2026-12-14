import { useEffect } from 'react';
import { siteConfig } from '../config/site';

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  structuredData?: Record<string, unknown>;
}

export function useDocumentTitle({ title, description, path, structuredData }: SeoOptions) {
  useEffect(() => {
    const fullTitle = `${title} | PROLUXIA Cameroun`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) el.setAttribute('property', prop);
        } else if (selector.includes('name=')) {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) el.setAttribute('name', name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);

    const canonicalUrl = `${siteConfig.domain}${path}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const scriptId = 'proluxia-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    const baseOrg = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteConfig.contact.companyName,
      legalName: siteConfig.contact.legalEntity,
      url: siteConfig.domain,
      email: siteConfig.contact.emailClient,
      telephone: siteConfig.contact.whatsappDisplay,
      areaServed: siteConfig.contact.cameroonCities,
    };

    const jsonLd = structuredData || baseOrg;
    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(jsonLd);
    document.head.appendChild(script);
  }, [title, description, path, structuredData]);
}
