import type { FAQItem } from '../types';

export const faqItems: FAQItem[] = [
  {
    id: 'faq-booking-confirm',
    category: 'reservation',
    showOnHome: true,
    question: {
      fr: 'Comment fonctionne la réservation et la confirmation chez PROLUXIA ?',
      en: 'How do booking requests and confirmations work with PROLUXIA?',
    },
    answer: {
      fr: 'Vous sélectionnez votre résidence, véhicule avec chauffeur ou prestation de conciergerie sur le site, puis transmettez votre demande directement sur WhatsApp au +237 6 52 68 78 40. Aucune réservation n’est considérée comme définitive avant vérification des disponibilités et confirmation écrite par notre équipe.',
      en: 'Select your residence, chauffeur-driven vehicle, or concierge service on the website and send your request directly via WhatsApp (+237 6 52 68 78 40). No reservation is final until our team verifies availability and sends written confirmation.',
    },
  },
  {
    id: 'faq-online-payment',
    category: 'reservation',
    showOnHome: true,
    question: {
      fr: 'Dois-je payer en ligne ou créer un compte client pour réserver ?',
      en: 'Do I need to pay online or create an account to book?',
    },
    answer: {
      fr: 'Non. Aucun paiement en ligne ni aucune création de compte ne sont obligatoires sur la plateforme : vous pouvez initier votre demande librement via WhatsApp. Un espace client reste toutefois disponible si vous souhaitez centraliser vos préférences et vos demandes.',
      en: 'No. Neither online payment nor account creation is mandatory on the platform: you may initiate your request freely via WhatsApp. A client workspace is also available if you wish to organize your preferences and requests.',
    },
  },
  {
    id: 'faq-cities',
    category: 'general',
    showOnHome: true,
    question: {
      fr: 'Dans quelles villes du Cameroun intervenez-vous ?',
      en: 'Which cities in Cameroon do you cover?',
    },
    answer: {
      fr: 'PROLUXIA opère principalement à Yaoundé et à Douala, et coordonne également certaines prestations vers Kribi selon la nature de votre demande. L’entreprise dispose en outre d’une représentation internationale au Canada.',
      en: 'PROLUXIA operates primarily in Yaoundé and Douala, and also coordinates select services toward Kribi depending on your request. The company also maintains an international office in Canada.',
    },
  },
  {
    id: 'faq-residences-districts',
    category: 'residences',
    showOnHome: true,
    question: {
      fr: 'Dans quels quartiers de Yaoundé et Douala sont situées vos résidences ?',
      en: 'In which neighborhoods of Yaoundé and Douala are your residences located?',
    },
    answer: {
      fr: 'À Yaoundé, notre sélection privilégie Bastos (quartier diplomatique et résidentiel calme) et le secteur du Golf (environnement verdoyant). À Douala, nous intervenons notamment à Bonapriso (quartier résidentiel prisé proche de l’aéroport) et à Akwa (cœur des affaires). Le guide interactif des quartiers sur la page d’accueil vous aide à orienter votre choix.',
      en: 'In Yaoundé, our portfolio focuses on Bastos (quiet diplomatic district) and Golf (green residential setting). In Douala, we operate notably in Bonapriso (leafy residential district close to the airport) and Akwa (commercial heart). Our interactive neighborhood guide on the homepage helps orient your choice.',
    },
  },
  {
    id: 'faq-residences-standards',
    category: 'residences',
    showOnHome: false,
    question: {
      fr: 'Quels équipements et standards retrouve-t-on dans les résidences PROLUXIA ?',
      en: 'What amenities and standards are provided in PROLUXIA residences?',
    },
    answer: {
      fr: 'Chaque résidence partenaire fait l’objet d’une sélection rigoureuse intégrant la sécurité, la continuité électrique (groupe électrogène/onduleur selon le bien), l’accès Wi-Fi haut débit et le confort d’accueil. Chaque fiche dispose aussi d’une visionneuse HD pour inspecter les finitions et les pièces avant votre venue.',
      en: 'Each partner residence is carefully audited for perimeter security, power continuity, high-speed Wi-Fi, and residential comfort. Every listing also includes a high-resolution photo viewer to inspect interior finishes prior to arrival.',
    },
  },
  {
    id: 'faq-residences-long-stay',
    category: 'residences',
    showOnHome: false,
    question: {
      fr: 'Proposez-vous des séjours prolongés pour les entreprises et délégations ?',
      en: 'Do you accommodate extended stays for companies and delegations?',
    },
    answer: {
      fr: 'Oui. Nos résidences à Yaoundé et Douala accueillent aussi bien des séjours courts que des installations prolongées, avec possibilité d’associer intendance privée, facturation entreprise et mobilité avec chauffeur sur devis.',
      en: 'Yes. Our residences in Yaoundé and Douala accommodate both short stays and extended visits, with optional private stewardship, corporate invoicing, and chauffeur mobility on quote.',
    },
  },
  {
    id: 'faq-chauffeur-included',
    category: 'vehicules',
    showOnHome: true,
    question: {
      fr: 'Les véhicules sont-ils toujours proposés avec un chauffeur VIP ?',
      en: 'Are vehicles always provided with a VIP chauffeur?',
    },
    answer: {
      fr: 'Oui. Les tarifs publiés dans notre flotte (berlines VIP, SUV VIP, SUV confort et utilitaire) incluent systématiquement un chauffeur PROLUXIA formé à la ponctualité et au protocole. Pour toute formule spécifique ou mise à disposition multi-jours, vous pouvez nous consulter sur WhatsApp.',
      en: 'Yes. Published rates across our fleet (VIP sedans, VIP SUVs, comfort SUVs, and utility vehicles) include a PROLUXIA chauffeur trained in punctuality and executive protocol. For multi-day charters or tailored routing, contact us on WhatsApp.',
    },
  },
  {
    id: 'faq-vehicules-aeroport',
    category: 'vehicules',
    showOnHome: true,
    question: {
      fr: 'Quelles informations fournir pour un accueil ou transfert aéroport (Nsimalen / Douala) ?',
      en: 'What information should I provide for an airport pickup or transfer (Nsimalen / Douala)?',
    },
    answer: {
      fr: 'Merci d’indiquer la ville, l’aéroport (Yaoundé-Nsimalen ou Douala International), la date, le numéro de vol, l’heure d’arrivée prévue, le nombre de passagers et le volume de bagages afin que PROLUXIA coordonne votre chauffeur et confirme le devis.',
      en: 'Please provide the city, airport (Yaoundé-Nsimalen or Douala International), date, flight number, scheduled arrival time, passenger count, and luggage details so PROLUXIA can assign your chauffeur and confirm the quote.',
    },
  },
  {
    id: 'faq-vehicules-convoi',
    category: 'vehicules',
    showOnHome: false,
    question: {
      fr: 'Peut-on réserver plusieurs véhicules ou coordonner un cortège officiel ?',
      en: 'Can we book multiple vehicles or coordinate an official convoy?',
    },
    answer: {
      fr: 'Oui. Pour les délégations, missions diplomatiques ou déplacements d’équipes dirigeantes à Yaoundé et Douala, PROLUXIA coordonne plusieurs véhicules avec chauffeurs, un point de contact unique et des feuilles de route adaptées à votre agenda.',
      en: 'Yes. For delegations, diplomatic missions, or executive teams in Yaoundé and Douala, PROLUXIA coordinates multi-vehicle chauffeur deployments, a single dispatch coordinator, and structured itinerary sheets.',
    },
  },
  {
    id: 'faq-conciergerie-intendance',
    category: 'conciergerie',
    showOnHome: true,
    question: {
      fr: 'Que couvre l’accompagnement de conciergerie privée et d’intendance ?',
      en: 'What does private concierge and residential stewardship cover?',
    },
    answer: {
      fr: 'Notre conciergerie coordonne la préparation de votre résidence avant arrivée, les courses et approvisionnements, la blanchisserie, la coordination de réservations de tables ou d’agenda, ainsi que l’organisation d’événements privés ou professionnels sur devis.',
      en: 'Our concierge desk handles pre-arrival residence preparation, bespoke provisioning, laundry coordination, dining and schedule reservations, as well as private or corporate events on quote.',
    },
  },
  {
    id: 'faq-conciergerie-b2b',
    category: 'conciergerie',
    showOnHome: false,
    question: {
      fr: 'Proposez-vous un accompagnement pour les partenaires et entreprises en marque blanche ?',
      en: 'Do you offer white-label support for corporate partners?',
    },
    answer: {
      fr: 'Oui. PROLUXIA propose des partenariats souples permettant à votre équipe de conserver la relation directe avec ses clients ou invités, avec un point de contact unique, des accords de discrétion et des modalités de communication convenues à l’avance.',
      en: 'Yes. PROLUXIA offers flexible partnerships where your team retains the client relationship, supported by a single point of contact, discretion agreements, and pre-agreed communication protocols.',
    },
  },
  {
    id: 'faq-tarifs-indicatifs',
    category: 'general',
    showOnHome: false,
    question: {
      fr: 'Comment fonctionne l’affichage des prix en FCFA (XAF) et en Euros (€) ?',
      en: 'How does the FCFA (XAF) and Euro (€) currency display work?',
    },
    answer: {
      fr: 'Le sélecteur de devise en en-tête permet d’afficher les tarifs indicatifs soit en Francs CFA (XAF), soit en Euros (€) sur la base de la parité fixe indicative 1 € = 655,957 FCFA. Les devis définitifs sont toujours reconfirmés par écrit par notre équipe selon vos dates et votre itinéraire.',
      en: 'The currency switcher in the header lets you view indicative rates either in CFA Francs (XAF) or Euros (€) using the fixed indicative parity 1 € = 655.957 FCFA. Final quotes are always reconfirmed in writing by our team based on your dates and itinerary.',
    },
  },
  {
    id: 'faq-autre-question',
    category: 'conciergerie',
    showOnHome: false,
    question: {
      fr: 'Ma demande est très spécifique : comment obtenir une réponse personnalisée ?',
      en: 'My request is very specific: how can I receive a tailored answer?',
    },
    answer: {
      fr: 'Pour toute demande particulière non couverte par nos fiches (événement privé, cortège officiel, intendance sur mesure), échangez directement avec notre équipe via WhatsApp au +237 6 52 68 78 40 ou par email à service_client@proluxia-cm.com.',
      en: 'For any bespoke request not covered here (private event, official convoy, custom stewardship), contact our team directly via WhatsApp at +237 6 52 68 78 40 or email service_client@proluxia-cm.com.',
    },
  },
];
