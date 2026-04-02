export interface NavItem {
  label: string;
  href: string;
}

export interface CTA {
  label: string;
  href: string;
}

export interface SectionBase {
  id: string;
  type: string;
  headline: string;
  subheadline?: string;
  primaryCta?: CTA;
  secondaryCta?: CTA;
  content?: Record<string, unknown>;
}

export interface PageDefinition {
  path: string;
  name: string;
  sections: SectionBase[];
}

export interface ApiResponse {
  ok: boolean;
  message: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone?: string;
  reason: string;
  message: string;
}

export interface ReservationFormData {
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: string;
  occasion?: string;
  notes?: string;
}

export interface NewsletterFormData {
  email: string;
}
