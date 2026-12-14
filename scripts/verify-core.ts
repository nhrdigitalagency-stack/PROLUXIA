import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { siteConfig, WHATSAPP_NUMBER } from '../src/config/site';
import { careerOpenings } from '../src/data/careers';
import { getVisibleConciergeServices } from '../src/data/concierge';
import { faqItems } from '../src/data/faq';
import { getJournalArticleBySlug, journalArticles } from '../src/data/journal';
import { mediaRegistry } from '../src/data/media';
import { prestigeNeighborhoods } from '../src/data/neighborhoods';
import { getVisibleResidences } from '../src/data/residences';
import { clientTestimonials, qualityStandardBadges } from '../src/data/testimonials';
import { getVisibleVehicles } from '../src/data/vehicles';
import {
  validateForgotPasswordFields,
  validateLoginFields,
  validateRegisterFields,
} from '../src/lib/authValidation';
import { calculateNights, formatCurrency, formatXAF } from '../src/lib/formatting';
import {
  validateConciergeBooking,
  validateContactForm,
  validateResidenceBooking,
  validateVehicleBooking,
} from '../src/lib/validation';
import {
  buildConciergeWhatsAppMessage,
  buildContactWhatsAppMessage,
  buildGeneralWhatsAppMessage,
  buildResidenceWhatsAppMessage,
  buildVehicleWhatsAppMessage,
  buildWhatsAppUrl,
} from '../src/lib/whatsapp';

// 1. Catalog integrity
const residences = getVisibleResidences();
const vehicles = getVisibleVehicles();
const services = getVisibleConciergeServices();
assert.equal(residences.length, 4, 'Expected 4 visible residences');
assert.equal(vehicles.length, 8, 'Expected 8 visible vehicles');
assert.equal(services.length, 5, 'Expected 5 visible concierge services');

// 2. WhatsApp URL builder & templates
assert.equal(WHATSAPP_NUMBER, '237652687840');
const resMsgFr = buildResidenceWhatsAppMessage(
  {
    residenceName: "Nandi's Home",
    location: 'Yaoundé',
    checkIn: '20 décembre 2026',
    checkOut: '24 décembre 2026',
    nights: 4,
    adults: 2,
    children: 1,
    clientName: 'Jean Mbarga',
    notes: '',
  },
  'fr'
);
assert.ok(!resMsgFr.includes('undefined') && !resMsgFr.includes('null'));
const waResUrl = buildWhatsAppUrl(resMsgFr);
assert.ok(waResUrl.startsWith('https://wa.me/237652687840?text='));

const vehMsgEn = buildVehicleWhatsAppMessage(
  {
    vehicleName: 'Mercedes-Benz GLS',
    departureDate: 'December 20, 2026',
    pickupTime: '09:00',
    pickupLocation: 'Nsimalen Airport',
    destination: 'Bastos',
    passengers: 3,
    clientName: 'Claire Ndi',
  },
  'en'
);
assert.ok(!vehMsgEn.includes('undefined') && !vehMsgEn.includes('null'));
assert.ok(buildWhatsAppUrl(vehMsgEn).startsWith('https://wa.me/237652687840?text='));

const conMsgFr = buildConciergeWhatsAppMessage(
  {
    serviceName: 'Accueil aéroport & protocole VIP',
    desiredDate: '22 décembre 2026',
    location: 'Douala',
    clientName: 'Paul Fotso',
    description: 'Arrivée vol AF 958 avec 2 valises.',
  },
  'fr'
);
assert.ok(!conMsgFr.includes('undefined') && !conMsgFr.includes('null'));

const genMsgEn = buildGeneralWhatsAppMessage('en');
assert.ok(genMsgEn.includes('Hello Proluxia'));

const contactMsgFr = buildContactWhatsAppMessage(
  {
    clientName: 'Aline Biya',
    subject: 'Partenariat',
    service: 'Conciergerie privée',
    message: 'Demande de partenariat annuel pour délégations.',
  },
  'fr'
);
assert.ok(contactMsgFr.includes('Partenariat'));

// 3. Formatting & night math & neighborhoods
assert.equal(calculateNights('2026-12-20', '2026-12-24'), 4);
assert.equal(calculateNights('2026-12-24', '2026-12-20'), 0);
assert.ok(formatXAF(87000, 'fr').includes('87'));
assert.ok(formatXAF(null, 'fr') === 'Sur devis');
assert.equal(formatCurrency(655957, 'en', 'EUR'), '≈ 1,000 €');
assert.ok(formatCurrency(100000, 'en', 'EUR').includes('152 €'));
assert.equal(prestigeNeighborhoods.length, 4, 'Expected 4 prestige neighborhoods (Bastos, Golf, Bonapriso, Akwa)');

// 4. Form validations
const badResErrors = validateResidenceBooking(
  {
    residenceName: "Nandi's Home",
    checkIn: '2020-01-01',
    checkOut: '2019-12-30',
    adults: 5,
    children: 0,
    clientName: '',
    maxCapacity: 4,
  },
  'fr'
);
assert.ok(badResErrors.checkIn && badResErrors.checkOut && badResErrors.adults && badResErrors.clientName);

const goodResErrors = validateResidenceBooking(
  {
    residenceName: "Nandi's Home",
    checkIn: '2027-01-10',
    checkOut: '2027-01-13',
    adults: 2,
    children: 1,
    clientName: 'Jean Mbarga',
    maxCapacity: 4,
  },
  'fr'
);
assert.equal(Object.keys(goodResErrors).length, 0);

const badVehErrors = validateVehicleBooking(
  {
    vehicleName: 'Mercedes Classe E W213',
    departureDate: '2027-01-10',
    pickupTime: '10:00',
    pickupLocation: 'Bastos',
    destination: 'Nsimalen',
    passengers: 6,
    maxSeats: 3,
    clientName: 'Test Client',
  },
  'fr'
);
assert.ok(badVehErrors.passengers);

const badConErrors = validateConciergeBooking(
  {
    serviceName: 'Transferts aéroport',
    desiredDate: '',
    location: '',
    clientName: 'A',
    description: 'hi',
  },
  'fr'
);
assert.ok(badConErrors.desiredDate && badConErrors.location && badConErrors.clientName && badConErrors.description);

const badContactErrors = validateContactForm(
  { clientName: '', subject: '', service: '', message: 'short' },
  'en'
);
assert.ok(badContactErrors.clientName && badContactErrors.subject && badContactErrors.service && badContactErrors.message);

// 5. Auth validation, careers & verified socials
assert.equal(careerOpenings.length, 3, 'Expected 3 career openings');
assert.equal(siteConfig.verifiedSocials.length, 3, 'Expected 3 verified socials from proluxia-cm.com');

const badLogin = validateLoginFields({ email: 'bad', password: '123' }, 'fr');
assert.ok(badLogin.email && badLogin.password);
assert.equal(Object.keys(validateLoginFields({ email: 'client@proluxia-cm.com', password: 'password123' }, 'fr')).length, 0);

const badReg = validateRegisterFields(
  {
    firstName: 'A',
    lastName: 'B',
    email: 'nope',
    phone: '123',
    password: 'short',
    confirmPassword: 'other',
    acceptedPrivacy: false,
  },
  'fr'
);
assert.ok(
  badReg.firstName &&
    badReg.lastName &&
    badReg.email &&
    badReg.phone &&
    badReg.password &&
    badReg.confirmPassword &&
    badReg.acceptedPrivacy
);

assert.ok(validateForgotPasswordFields({ email: 'invalid' }, 'en').email);
assert.equal(Object.keys(validateForgotPasswordFields({ email: 'user@example.com' }, 'en')).length, 0);

// 6. HD Residence Gallery metadata & Journal articles
for (const res of residences) {
  assert.ok(res.images.length >= 4, `Expected at least 4 HD images for ${res.name}`);
  for (const img of res.images) {
    assert.ok(img.roomLabel?.fr && img.finishDetail?.fr, `Missing HD viewer metadata in ${res.name}`);
  }
}
assert.equal(journalArticles.length, 3, 'Expected 3 Journal editorial briefs');
assert.ok(getJournalArticleBySlug('standards-residences-prestige-cameroun'));

// 7. FAQ thematic categories & testimonials/badges integrity
const faqThemes = new Set(faqItems.map((item) => item.category));
assert.ok(faqThemes.has('residences'), 'FAQ must include residences theme');
assert.ok(faqThemes.has('vehicules'), 'FAQ must include VIP chauffeur/vehicles theme');
assert.ok(faqThemes.has('conciergerie'), 'FAQ must include concierge theme');
assert.ok(faqItems.length >= 12, 'Expected expanded FAQ catalog');
assert.equal(qualityStandardBadges.length, 4, 'Expected 4 operational quality badges');
assert.equal(clientTestimonials.length, 3, 'Expected 3 carousel testimonial templates');
assert.ok(
  clientTestimonials.every((t) => t.isPlaceholder === true),
  'Sample testimonials must remain explicitly marked as provisional placeholders until verified client reviews are added'
);

// 8. Public image assets exist on disk
for (const [key, asset] of Object.entries(mediaRegistry)) {
  assert.ok(asset.src.startsWith('/images/'), `Expected /images/ path for ${key}`);
  const filePath = path.resolve(process.cwd(), 'public', asset.src.replace(/^\//, ''));
  assert.ok(fs.existsSync(filePath), `Missing public image file for ${key}: ${filePath}`);
  assert.ok(fs.statSync(filePath).size > 10000, `Empty or invalid image file for ${key}`);
}

console.log('ALL_CORE_UNIT_TESTS_PASSED');
