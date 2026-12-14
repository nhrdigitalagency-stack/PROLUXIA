import type { ServiceType } from './index';

export type UserRole = 'client' | 'partner';

export interface AuthUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company?: string;
  cityPreference: 'Yaoundé' | 'Douala' | 'Kribi';
  role: UserRole;
  ndaRequired: boolean;
  isDemoAccount: boolean;
  createdAt: string;
}

export type ClientRequestStatus =
  | 'sent_whatsapp'
  | 'under_review'
  | 'quote_ready'
  | 'confirmed';

export interface ClientRequestItem {
  id: string;
  reference: string;
  serviceType: ServiceType;
  title: string;
  location: string;
  dateLabel: string;
  summary: string;
  whatsappMessage: string;
  estimatedXAF: number | null;
  status: ClientRequestStatus;
  createdAt: string;
  isDemoSeed?: boolean;
}

export interface ClientSupportMessage {
  id: string;
  sender: 'user' | 'concierge';
  authorName: string;
  body: string;
  createdAt: string;
}
