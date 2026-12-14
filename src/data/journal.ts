import { mediaRegistry } from './media';
import type { LocalizedText, MediaAsset } from '../types';

export interface JournalArticle {
  id: string;
  slug: string;
  category: 'residences' | 'mobility' | 'lifestyle';
  categoryLabel: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  readTime: LocalizedText;
  publishedLabel: LocalizedText;
  media: MediaAsset;
  paragraphs: LocalizedText[];
}

export const journalArticles: JournalArticle[] = [
  {
    id: 'art-residences-standards',
    slug: 'standards-residences-prestige-cameroun',
    category: 'residences',
    categoryLabel: {
      fr: 'Architecture & Résidences',
      en: 'Architecture & Estates',
    },
    title: {
      fr: 'Habiter Yaoundé et Douala : les fondamentaux d’une résidence vérifiée',
      en: 'Living in Yaoundé & Douala: What Defines a Verified Residence',
    },
    excerpt: {
      fr: 'Au-delà de la décoration intérieure, comment l’autonomie énergétique, la localisation à Bastos ou Bonapriso et l’intendance conditionnent la sérénité d’un séjour.',
      en: 'Beyond interior finishes, why power autonomy, prime Bastos or Bonapriso addresses, and quiet stewardship define an effortless stay.',
    },
    readTime: { fr: '4 min de lecture', en: '4 min read' },
    publishedLabel: { fr: 'Dossier éditorial PROLUXIA', en: 'PROLUXIA Editorial Brief' },
    media: mediaRegistry.residenceMoliere,
    paragraphs: [
      {
        fr: 'Un séjour de direction ou une mission diplomatique à Yaoundé comme à Douala exige une continuité sans faille. Lorsqu’un agenda officiel alterne réunions ministérielles à Bastos, dîners privés au Golf ou rendez-vous économiques à Bonapriso, l’hébergement doit offrir autant de fiabilité technique que de raffinement.',
        en: 'Executive travel or diplomatic missions in Yaoundé and Douala require uninterrupted continuity. When daily schedules span briefings in Bastos, private dinners in Golf, or corporate appointments in Bonapriso, a residence must pair technical reliability with architectural poise.',
      },
      {
        fr: 'Chaque adresse présentée par PROLUXIA — qu’il s’agisse de Nandi’s Home, de la Résidence Molière, d’Eden Z ou de Chic Africa — fait l’objet d’une vérification préalable : capacité exacte, qualité de la literie et des matériaux intérieurs, connexion haut débit et autonomie eau/électricité.',
        en: 'Every property presented by PROLUXIA—whether Nandi’s Home, Résidence Molière, Eden Z, or Chic Africa—is audited in advance: exact capacity, interior craftsmanship, high-speed internet, and verified power and water backup.',
      },
      {
        fr: 'L’intendance discrète permet ensuite d’adapter l’adresse à votre rythme : préparation avant arrivée, linge de maison, approvisionnement sur demande et coordination immédiate avec votre chauffeur dédié.',
        en: 'Discreet stewardship then tailors the residence to your rhythm: pre-arrival preparation, pressed linens, bespoke provisioning, and seamless coordination with your private chauffeur.',
      },
    ],
  },
  {
    id: 'art-protocole-aeroport',
    slug: 'protocole-aeroport-nsimalen-douala-mobilite',
    category: 'mobility',
    categoryLabel: {
      fr: 'Mobilité & Protocole',
      en: 'Mobility & Protocol',
    },
    title: {
      fr: 'De la passerelle à votre résidence : structurer une arrivée VIP sans attente',
      en: 'From Aircraft Arrival to Residence: Structuring a Seamless VIP Handover',
    },
    excerpt: {
      fr: 'Comment la coordination entre accueil aéroportuaire à Nsimalen ou Douala et berline avec chauffeur transforme les premières minutes au Cameroun.',
      en: 'How aligning airport protocol at Nsimalen or Douala with a dedicated chauffeur transforms your arrival in Cameroon.',
    },
    readTime: { fr: '3 min de lecture', en: '3 min read' },
    publishedLabel: { fr: 'Dossier éditorial PROLUXIA', en: 'PROLUXIA Editorial Brief' },
    media: mediaRegistry.heroArrival,
    paragraphs: [
      {
        fr: 'Les vols internationaux arrivant à Yaoundé-Nsimalen ou à l’Aéroport International de Douala atterrissent fréquemment en soirée. Après plusieurs heures de trajet, la fluidité de la prise en charge conditionne la qualité du séjour dès la sortie de l’appareil.',
        en: 'International flights arriving at Yaoundé-Nsimalen or Douala International Airport frequently land in the evening. After a long-haul flight, a composed handover shapes the entire stay from the first moment.',
      },
      {
        fr: 'En communiquant votre numéro de vol et le nombre de passagers à votre coordinateur PROLUXIA, l’accueil aéroportuaire est aligné en temps réel avec votre véhicule avec chauffeur — Mercedes-Benz GLS, Classe E, Toyota Land Cruiser ou Prado selon votre besoin.',
        en: 'By sharing your flight reference and passenger count with your PROLUXIA coordinator, airport welcome aligns seamlessly with your chauffeur-driven vehicle—Mercedes-Benz GLS, E-Class, Toyota Land Cruiser, or Prado.',
      },
    ],
  },
  {
    id: 'art-art-de-recevoir',
    slug: 'delegations-marque-blanche-art-de-recevoir',
    category: 'lifestyle',
    categoryLabel: {
      fr: 'Art de recevoir & B2B',
      en: 'Hospitality & B2B',
    },
    title: {
      fr: 'Délégations, réceptions privées et service en marque blanche au Cameroun',
      en: 'Delegations, Private Receptions & White-Label Delivery in Cameroon',
    },
    excerpt: {
      fr: 'Pourquoi les organisations internationales et partenaires hôteliers confient la logistique de leurs hôtes à un interlocuteur unique sous confidentialité.',
      en: 'Why international organizations and hospitality partners entrust guest logistics to a single NDA-bound coordinator.',
    },
    readTime: { fr: '4 min de lecture', en: '4 min read' },
    publishedLabel: { fr: 'Dossier éditorial PROLUXIA', en: 'PROLUXIA Editorial Brief' },
    media: mediaRegistry.conciergeTable,
    paragraphs: [
      {
        fr: 'Accueillir un conseil d’administration, une mission institutionnelle ou des invités familiaux entre Yaoundé, Douala et Kribi suppose d’harmoniser hébergements, rotations de véhicules et accueil sur site sans multiplication d’intermédiaires.',
        en: 'Hosting an executive board, institutional delegation, or private guests across Yaoundé, Douala, and Kribi requires aligning residences, multi-vehicle rotations, and guest care through one accountable team.',
      },
      {
        fr: 'PROLUXIA intervient aussi bien en direct qu’en marque blanche pour ses partenaires — hôtels, agences et directions générales — tout en préservant l’anonymat, la confidentialité des agendas et une clarté tarifaire validée par devis écrit.',
        en: 'PROLUXIA operates both directly and under white-label delivery for partners—hotels, travel agencies, and corporate leadership—while upholding strict confidentiality and written quote transparency.',
      },
    ],
  },
];

export function getJournalArticleBySlug(slug: string): JournalArticle | undefined {
  return journalArticles.find((a) => a.slug === slug);
}
