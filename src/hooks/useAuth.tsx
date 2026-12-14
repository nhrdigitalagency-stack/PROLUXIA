import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { ServiceType } from '../types';
import type {
  AuthUser,
  ClientRequestItem,
  ClientRequestStatus,
  ClientSupportMessage,
  UserRole,
} from '../types/auth';

const STORAGE_KEY = 'proluxia_member_workspace_v1';

interface PersistedWorkspace {
  user: AuthUser | null;
  requests: ClientRequestItem[];
  messages: ClientSupportMessage[];
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  requests: ClientRequestItem[];
  messages: ClientSupportMessage[];
  login: (email: string, role?: UserRole) => void;
  loginAsDemo: (role: UserRole) => void;
  register: (payload: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    company?: string;
    role: UserRole;
  }) => void;
  logout: () => void;
  updateProfile: (patch: Partial<AuthUser>) => void;
  addRequest: (payload: {
    serviceType: ServiceType;
    title: string;
    location: string;
    dateLabel: string;
    summary: string;
    whatsappMessage: string;
    estimatedXAF: number | null;
  }) => ClientRequestItem;
  updateRequestStatus: (id: string, status: ClientRequestStatus) => void;
  addSupportMessage: (body: string) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getDemoSeeds(role: UserRole): {
  user: AuthUser;
  requests: ClientRequestItem[];
  messages: ClientSupportMessage[];
} {
  const nowIso = new Date().toISOString();
  if (role === 'partner') {
    return {
      user: {
        id: 'demo-partner-01',
        firstName: 'Direction',
        lastName: 'Partenaire B2B',
        email: 'partenaire.demo@proluxia-cm.com',
        phone: '+237 6 52 68 78 40',
        company: 'Agence & Protocole Partenaire (Démonstration)',
        cityPreference: 'Yaoundé',
        role: 'partner',
        ndaRequired: true,
        isDemoAccount: true,
        createdAt: nowIso,
      },
      requests: [
        {
          id: 'req-demo-p1',
          reference: 'PRX-B2B-104',
          serviceType: 'vehicle',
          title: 'Mercedes Classe E W213 (Marque blanche)',
          location: 'Yaoundé — Bastos & Nsimalen',
          dateLabel: 'Dossier démonstration · 3 jours',
          summary: 'Mise à disposition protocole sans logo visible, chauffeur bilingue.',
          whatsappMessage:
            'Bonjour Proluxia, suivi du dossier partenaire PRX-B2B-104 (Mercedes Classe E W213 en marque blanche à Yaoundé).',
          estimatedXAF: 510000,
          status: 'quote_ready',
          createdAt: nowIso,
          isDemoSeed: true,
        },
        {
          id: 'req-demo-p2',
          reference: 'PRX-B2B-098',
          serviceType: 'concierge',
          title: 'Accueil aéroport & protocole VIP',
          location: 'Douala International',
          dateLabel: 'Dossier démonstration',
          summary: 'Accueil passerelle délégation exécutive (4 personnes).',
          whatsappMessage:
            'Bonjour Proluxia, suivi du dossier partenaire PRX-B2B-098 (Accueil aéroport Douala).',
          estimatedXAF: null,
          status: 'under_review',
          createdAt: nowIso,
          isDemoSeed: true,
        },
      ],
      messages: [
        {
          id: 'msg-demo-p1',
          sender: 'concierge',
          authorName: 'Coordination Partenaires PROLUXIA',
          body: 'Espace de démonstration Partenaire / Marque blanche prêt. Toutes les confirmations définitives restent validées par notre équipe sur WhatsApp au +237 6 52 68 78 40.',
          createdAt: nowIso,
        },
      ],
    };
  }

  return {
    user: {
      id: 'demo-client-01',
      firstName: 'Invité',
      lastName: 'Démonstration',
      email: 'client.demo@proluxia-cm.com',
      phone: '+237 6 52 68 78 40',
      company: '',
      cityPreference: 'Yaoundé',
      role: 'client',
      ndaRequired: false,
      isDemoAccount: true,
      createdAt: nowIso,
    },
    requests: [
      {
        id: 'req-demo-c1',
        reference: 'PRX-204',
        serviceType: 'residence',
        title: "Nandi's Home — Séjour Yaoundé",
        location: 'Yaoundé',
        dateLabel: 'Dossier démonstration · 4 nuits',
        summary: '2 adultes · Préparation arrivée souhaitée.',
        whatsappMessage:
          "Bonjour Proluxia, je souhaite assurer le suivi de ma demande PRX-204 concernant la résidence Nandi's Home à Yaoundé.",
        estimatedXAF: 348000,
        status: 'under_review',
        createdAt: nowIso,
        isDemoSeed: true,
      },
      {
        id: 'req-demo-c2',
        reference: 'PRX-197',
        serviceType: 'vehicle',
        title: 'Toyota Land Cruiser + Chauffeur VIP',
        location: 'Douala (Bonapriso)',
        dateLabel: 'Dossier démonstration · 2 jours',
        summary: 'Transfert aéroport Douala vers Bonapriso et déplacements affaires.',
        whatsappMessage:
          'Bonjour Proluxia, je souhaite assurer le suivi de ma demande PRX-197 pour un Toyota Land Cruiser avec chauffeur à Douala.',
        estimatedXAF: 360000,
        status: 'quote_ready',
        createdAt: nowIso,
        isDemoSeed: true,
      },
    ],
    messages: [
      {
        id: 'msg-demo-c1',
        sender: 'concierge',
        authorName: 'Intendance PROLUXIA',
        body: 'Bienvenue dans la démonstration de votre espace membre. Préparez vos demandes ici ou poursuivez directement l’échange avec notre équipe sur WhatsApp.',
        createdAt: nowIso,
      },
    ],
  };
}

function readPersistedWorkspace(): PersistedWorkspace {
  if (typeof window === 'undefined') {
    return { user: null, requests: [], messages: [] };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { user: null, requests: [], messages: [] };
    const parsed = JSON.parse(raw) as PersistedWorkspace;
    return {
      user: parsed.user ?? null,
      requests: Array.isArray(parsed.requests) ? parsed.requests : [],
      messages: Array.isArray(parsed.messages) ? parsed.messages : [],
    };
  } catch {
    return { user: null, requests: [], messages: [] };
  }
}

function writePersistedWorkspace(state: PersistedWorkspace) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [workspace, setWorkspace] = useState<PersistedWorkspace>(() => readPersistedWorkspace());

  const persist = useCallback((next: PersistedWorkspace) => {
    setWorkspace(next);
    writePersistedWorkspace(next);
  }, []);

  const login = useCallback(
    (email: string, role: UserRole = 'client') => {
      const localPart = email.split('@')[0]?.replace(/[._-]+/g, ' ').trim() || 'Membre';
      const capitalized = localPart.charAt(0).toUpperCase() + localPart.slice(1);
      const user: AuthUser = {
        id: `usr-${Date.now()}`,
        firstName: capitalized,
        lastName: 'PROLUXIA',
        email: email.trim().toLowerCase(),
        phone: '',
        cityPreference: 'Yaoundé',
        role,
        ndaRequired: false,
        isDemoAccount: true,
        createdAt: new Date().toISOString(),
      };
      persist({
        user,
        requests: workspace.requests,
        messages: workspace.messages,
      });
    },
    [persist, workspace.messages, workspace.requests]
  );

  const loginAsDemo = useCallback(
    (role: UserRole) => {
      const seeds = getDemoSeeds(role);
      persist(seeds);
    },
    [persist]
  );

  const register = useCallback(
    (payload: {
      firstName: string;
      lastName: string;
      email: string;
      phone: string;
      company?: string;
      role: UserRole;
    }) => {
      const user: AuthUser = {
        id: `usr-${Date.now()}`,
        firstName: payload.firstName.trim(),
        lastName: payload.lastName.trim(),
        email: payload.email.trim().toLowerCase(),
        phone: payload.phone.trim(),
        company: payload.company?.trim() || undefined,
        cityPreference: 'Yaoundé',
        role: payload.role,
        ndaRequired: payload.role === 'partner',
        isDemoAccount: true,
        createdAt: new Date().toISOString(),
      };
      persist({
        user,
        requests: [],
        messages: [],
      });
    },
    [persist]
  );

  const logout = useCallback(() => {
    persist({ user: null, requests: [], messages: [] });
  }, [persist]);

  const updateProfile = useCallback(
    (patch: Partial<AuthUser>) => {
      if (!workspace.user) return;
      persist({
        ...workspace,
        user: { ...workspace.user, ...patch },
      });
    },
    [persist, workspace]
  );

  const addRequest = useCallback(
    (payload: {
      serviceType: ServiceType;
      title: string;
      location: string;
      dateLabel: string;
      summary: string;
      whatsappMessage: string;
      estimatedXAF: number | null;
    }): ClientRequestItem => {
      const item: ClientRequestItem = {
        id: `req-${Date.now()}`,
        reference: `PRX-${String(Math.floor(300 + Math.random() * 699))}`,
        serviceType: payload.serviceType,
        title: payload.title,
        location: payload.location,
        dateLabel: payload.dateLabel,
        summary: payload.summary,
        whatsappMessage: payload.whatsappMessage,
        estimatedXAF: payload.estimatedXAF,
        status: 'sent_whatsapp',
        createdAt: new Date().toISOString(),
        isDemoSeed: false,
      };
      persist({
        ...workspace,
        requests: [item, ...workspace.requests],
      });
      return item;
    },
    [persist, workspace]
  );

  const updateRequestStatus = useCallback(
    (id: string, status: ClientRequestStatus) => {
      persist({
        ...workspace,
        requests: workspace.requests.map((r) => (r.id === id ? { ...r, status } : r)),
      });
    },
    [persist, workspace]
  );

  const addSupportMessage = useCallback(
    (body: string) => {
      if (!workspace.user || !body.trim()) return;
      const msg: ClientSupportMessage = {
        id: `msg-${Date.now()}`,
        sender: 'user',
        authorName: `${workspace.user.firstName} ${workspace.user.lastName}`,
        body: body.trim(),
        createdAt: new Date().toISOString(),
      };
      persist({
        ...workspace,
        messages: [...workspace.messages, msg],
      });
    },
    [persist, workspace]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user: workspace.user,
      isAuthenticated: workspace.user !== null,
      requests: workspace.requests,
      messages: workspace.messages,
      login,
      loginAsDemo,
      register,
      logout,
      updateProfile,
      addRequest,
      updateRequestStatus,
      addSupportMessage,
    }),
    [
      workspace.user,
      workspace.requests,
      workspace.messages,
      login,
      loginAsDemo,
      register,
      logout,
      updateProfile,
      addRequest,
      updateRequestStatus,
      addSupportMessage,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
