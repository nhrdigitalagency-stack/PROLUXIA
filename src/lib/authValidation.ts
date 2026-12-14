import type { Language } from '../types';
import type { ValidationErrors } from './validation';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLoginFields(
  fields: { email: string; password: string },
  lang: Language
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!fields.email.trim() || !EMAIL_REGEX.test(fields.email.trim())) {
    errors.email =
      lang === 'fr' ? 'Veuillez saisir une adresse e-mail valide.' : 'Please enter a valid email address.';
  }

  if (!fields.password || fields.password.length < 6) {
    errors.password =
      lang === 'fr'
        ? 'Le mot de passe doit contenir au moins 6 caractères.'
        : 'Password must be at least 6 characters.';
  }

  return errors;
}

export function validateRegisterFields(
  fields: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
    acceptedPrivacy: boolean;
  },
  lang: Language
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!fields.firstName.trim() || fields.firstName.trim().length < 2) {
    errors.firstName =
      lang === 'fr' ? 'Veuillez indiquer votre prénom.' : 'Please enter your first name.';
  }

  if (!fields.lastName.trim() || fields.lastName.trim().length < 2) {
    errors.lastName =
      lang === 'fr' ? 'Veuillez indiquer votre nom.' : 'Please enter your last name.';
  }

  if (!fields.email.trim() || !EMAIL_REGEX.test(fields.email.trim())) {
    errors.email =
      lang === 'fr' ? 'Veuillez saisir une adresse e-mail valide.' : 'Please enter a valid email address.';
  }

  if (!fields.phone.trim() || fields.phone.trim().length < 8) {
    errors.phone =
      lang === 'fr'
        ? 'Veuillez saisir un numéro WhatsApp ou téléphone valide.'
        : 'Please enter a valid WhatsApp or phone number.';
  }

  if (!fields.password || fields.password.length < 8) {
    errors.password =
      lang === 'fr'
        ? 'Le mot de passe doit comporter au moins 8 caractères.'
        : 'Password must contain at least 8 characters.';
  }

  if (fields.password !== fields.confirmPassword) {
    errors.confirmPassword =
      lang === 'fr'
        ? 'Les deux mots de passe ne correspondent pas.'
        : 'The two passwords do not match.';
  }

  if (!fields.acceptedPrivacy) {
    errors.acceptedPrivacy =
      lang === 'fr'
        ? 'Veuillez accepter la politique de confidentialité pour créer un compte.'
        : 'Please accept the privacy policy to create an account.';
  }

  return errors;
}

export function validateForgotPasswordFields(
  fields: { email: string },
  lang: Language
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!fields.email.trim() || !EMAIL_REGEX.test(fields.email.trim())) {
    errors.email =
      lang === 'fr' ? 'Veuillez saisir une adresse e-mail valide.' : 'Please enter a valid email address.';
  }

  return errors;
}
