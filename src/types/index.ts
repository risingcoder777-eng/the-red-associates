export interface ExpertiseArea {
  id: string;
  title: string;
  description: string;
  icon: string;
  slug: string;
  pageSlug: string;
}

export interface PracticeAreaData {
  id: string;
  title: string;
  pageSlug: string;
  icon: string;
  heroTagline: string;
  heroSubTagline: string;
  description: string;
  overviewText: string;
  services: PracticeService[];
  approachSteps: ApproachStep[];
}

export interface PracticeService {
  icon: string;
  title: string;
  description: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  publishedDate: string;
  readingTime: string;
  url: string;
  featured?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface ContactInfo {
  address: string[];
  phones: string[];
  emails: string[];
  hours: string[];
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

export interface PolicyItem {
  id: string;
  title: string;
  description: string;
  fullText: string;
  icon: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface ConsultationFormData {
  legalArea: string;
  date: string;
  time: string;
  consultationMode: 'online' | 'in-person' | '';
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  clientMessage?: string;
}

export interface BookingResult {
  success: boolean;
  bookingId?: string;
  meetLink?: string;
  error?: string;
}

export interface ConsultationBooking {
  bookingId: string;
  legalArea: string;
  date: string;
  time: string;
  consultationMode: 'online' | 'in-person';
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  clientMessage?: string;
  assignedLawyerId: string | null;
  status: 'pending' | 'confirmed' | 'cancelled';
  calendarEventId: string | null;
  meetLink?: string;
  createdAt: string;
}

export interface ConsultationStepConfig {
  id: number;
  label: string;
  key: string;
}
