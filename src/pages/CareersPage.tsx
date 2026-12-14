import { Briefcase, MapPin } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { WhatsAppIcon } from '../components/whatsapp/WhatsAppIcon';
import { siteConfig } from '../config/site';
import { careerOpenings } from '../data/careers';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../hooks/useLanguage';
import { sanitizeText } from '../lib/formatting';
import { buildWhatsAppUrl } from '../lib/whatsapp';

export function CareersPage() {
  const { lang, pick, t } = useLanguage();

  useDocumentTitle({
    title: lang === 'fr' ? 'Carrières — Rejoindre PROLUXIA Cameroun' : 'Careers — Join PROLUXIA Cameroon',
    description:
      lang === 'fr'
        ? 'Opportunités de carrière chez PROLUXIA Cameroun : chauffeurs de protocole VIP, majordomes et gestionnaires de résidences.'
        : 'Career opportunities at PROLUXIA Cameroon: VIP protocol chauffeurs, private butlers, and property managers.',
    path: '/carrieres',
  });

  const [selectedRole, setSelectedRole] = useState(pick(careerOpenings[0].title));
  const [candidateName, setCandidateName] = useState('');
  const [city, setCity] = useState('Yaoundé');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('');
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPreparedUrl(null);
    if (candidateName.trim().length < 2 || experience.trim().length < 15) {
      setError(
        lang === 'fr'
          ? 'Veuillez renseigner votre nom complet et résumer votre expérience (15 caractères minimum).'
          : 'Please provide your full name and summarize your experience (minimum 15 characters).'
      );
      return;
    }
    setError('');

    const msg =
      lang === 'fr'
        ? [
            'Bonjour Proluxia,',
            '',
            'Je souhaite soumettre ma candidature pour rejoindre votre équipe.',
            '',
            `Poste visé : ${selectedRole}`,
            `Nom : ${sanitizeText(candidateName)}`,
            `Ville : ${sanitizeText(city)}`,
            phone.trim() ? `Téléphone : ${sanitizeText(phone)}` : '',
            `Parcours : ${sanitizeText(experience)}`,
          ]
            .filter(Boolean)
            .join('\n')
        : [
            'Hello Proluxia,',
            '',
            'I would like to apply to join your team.',
            '',
            `Target role: ${selectedRole}`,
            `Name: ${sanitizeText(candidateName)}`,
            `City: ${sanitizeText(city)}`,
            phone.trim() ? `Phone: ${sanitizeText(phone)}` : '',
            `Background: ${sanitizeText(experience)}`,
          ]
            .filter(Boolean)
            .join('\n');

    setPreparedUrl(buildWhatsAppUrl(msg));
  };

  const inputClass =
    'mt-1.5 w-full min-h-[44px] border border-[#E8E2D9] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#141414] focus:border-[#B59A68] focus:bg-[#FFFFFF] focus:outline-none';
  const labelClass = 'block text-xs font-semibold tracking-wide text-[#141414] uppercase';

  return (
    <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8 lg:py-16">
      <Breadcrumb
        items={[
          { label: t.common.breadcrumbHome, to: '/' },
          { label: lang === 'fr' ? 'Carrières' : 'Careers' },
        ]}
      />

      <header className="max-w-3xl border-b border-[#E8E2D9] pb-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#8C7343] uppercase">
          GROUP PROLUXIA SARL
        </p>
        <h1 className="mt-3 font-display text-4xl font-medium text-[#141414] sm:text-5xl">
          {lang === 'fr'
            ? 'Rejoindre une maison d’exigence et de protocole'
            : 'Join a house of discretion and operational excellence'}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#5C5A56]">
          {lang === 'fr'
            ? 'La qualité de PROLUXIA repose sur des femmes et des hommes rigoureux, discrets et engagés à Yaoundé, Douala et Kribi.'
            : 'PROLUXIA’s service standard relies on disciplined, discreet, and attentive professionals across Yaoundé, Douala, and Kribi.'}
        </p>
      </header>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        {/* Open Roles */}
        <section className="space-y-6 lg:col-span-7">
          <h2 className="font-display text-3xl font-medium text-[#141414]">
            {lang === 'fr' ? 'Profils recherchés' : 'Open Profiles'}
          </h2>

          <div className="space-y-5">
            {careerOpenings.map((role) => (
              <article
                key={role.id}
                className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 transition-colors hover:border-[#B59A68]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8C7343] uppercase tracking-wider font-semibold">
                  <span>{pick(role.department)}</span>
                  <span>{pick(role.contractType)}</span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-medium text-[#141414]">
                  {pick(role.title)}
                </h3>

                <p className="mt-2 flex items-center gap-1.5 text-xs text-[#66635E]">
                  <MapPin className="h-3.5 w-3.5 text-[#8C7343]" aria-hidden="true" />
                  <span>{pick(role.location)}</span>
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#5C5A56]">
                  {pick(role.description)}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-[#E8E2D9] pt-4 text-xs text-[#5C5A56]">
                  {role.requirements.map((req) => (
                    <li key={req.fr} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 bg-[#B59A68]" />
                      <span>{pick(req)}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => setSelectedRole(pick(role.title))}
                  className="mt-5 inline-flex min-h-[40px] cursor-pointer items-center gap-2 border border-[#141414] px-4 py-2 text-xs font-semibold tracking-wider text-[#141414] uppercase hover:bg-[#141414] hover:text-[#FAF9F6]"
                >
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'fr' ? 'Postuler à ce profil' : 'Apply for this role'}</span>
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* Application Form */}
        <aside className="lg:col-span-5">
          <div className="border border-[#E8E2D9] bg-[#FFFFFF] p-6 sm:p-8 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl font-medium text-[#141414]">
              {lang === 'fr' ? 'Soumettre votre candidature' : 'Submit your application'}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C5A56]">
              {lang === 'fr'
                ? `Préparez votre présentation pour l'envoyer sur WhatsApp (${siteConfig.contact.whatsappDisplay}) ou adressez votre CV à ${siteConfig.contact.emailClient}.`
                : `Prepare your profile message for WhatsApp (${siteConfig.contact.whatsappDisplay}) or email your CV to ${siteConfig.contact.emailClient}.`}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="car-role" className={labelClass}>
                  {lang === 'fr' ? 'Poste / Profil' : 'Role'}
                </label>
                <select
                  id="car-role"
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className={inputClass}
                >
                  {careerOpenings.map((r) => (
                    <option key={r.id} value={pick(r.title)}>
                      {pick(r.title)}
                    </option>
                  ))}
                  <option value={lang === 'fr' ? 'Candidature spontanée' : 'Spontaneous application'}>
                    {lang === 'fr' ? 'Candidature spontanée' : 'Spontaneous application'}
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="car-name" className={labelClass}>
                  {lang === 'fr' ? 'Nom complet *' : 'Full name *'}
                </label>
                <input
                  id="car-name"
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="car-city" className={labelClass}>
                    {lang === 'fr' ? 'Ville' : 'City'}
                  </label>
                  <select
                    id="car-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className={inputClass}
                  >
                    <option value="Yaoundé">Yaoundé</option>
                    <option value="Douala">Douala</option>
                    <option value="Kribi">Kribi</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="car-phone" className={labelClass}>
                    {lang === 'fr' ? 'Téléphone' : 'Phone'}
                  </label>
                  <input
                    id="car-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="car-exp" className={labelClass}>
                  {lang === 'fr' ? 'Expérience & disponibilité *' : 'Experience & availability *'}
                </label>
                <textarea
                  id="car-exp"
                  rows={4}
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className={inputClass}
                />
              </div>

              {error && <p className="text-xs text-[#9E2A2B]">{error}</p>}

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center bg-[#141414] px-6 py-3 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
              >
                {lang === 'fr' ? 'Préparer ma candidature' : 'Prepare application'}
              </button>
            </form>

            {preparedUrl && (
              <div className="mt-5 border border-[#B59A68] bg-[#FAF9F6] p-4 space-y-3">
                <p className="text-xs text-[#5C5A56]">{t.common.whatsappNote}</p>
                <a
                  href={preparedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#141414] px-4 py-2.5 text-xs font-semibold tracking-wider text-[#FAF9F6] uppercase hover:bg-[#8C7343]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>{lang === 'fr' ? 'Envoyer sur WhatsApp' : 'Send on WhatsApp'}</span>
                </a>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
