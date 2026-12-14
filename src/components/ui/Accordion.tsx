import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import type { FAQItem } from '../../types';

interface AccordionListProps {
  items: FAQItem[];
  showCategoryLabel?: boolean;
}

const CATEGORY_LABELS: Record<FAQItem['category'], { fr: string; en: string }> = {
  general: { fr: 'Informations générales', en: 'General' },
  reservation: { fr: 'Réservation', en: 'Booking' },
  residences: { fr: 'Résidences', en: 'Residences' },
  vehicules: { fr: 'Chauffeurs VIP', en: 'VIP Chauffeurs' },
  conciergerie: { fr: 'Conciergerie', en: 'Concierge' },
};

export function AccordionList({ items, showCategoryLabel = false }: AccordionListProps) {
  const { lang, pick } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    if (items.length === 0) {
      setOpenId(null);
      return;
    }
    const stillVisible = openId && items.some((item) => item.id === openId);
    if (!stillVisible) {
      setOpenId(items[0].id);
    }
  }, [items, openId]);

  return (
    <div className="divide-y divide-[#E8E2D9] border-t border-b border-[#E8E2D9]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const triggerId = `faq-trigger-${item.id}`;

        return (
          <div key={item.id}>
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#8C7343]"
            >
              <div className="space-y-1">
                {showCategoryLabel && (
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#8C7343] uppercase">
                    {CATEGORY_LABELS[item.category][lang]}
                  </span>
                )}
                <span className="block font-display text-xl font-medium text-[#141414] sm:text-2xl">
                  {pick(item.question)}
                </span>
              </div>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#8C7343] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="pb-6 pr-8 text-sm leading-relaxed text-[#5C5A56] sm:text-base"
            >
              {pick(item.answer)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
