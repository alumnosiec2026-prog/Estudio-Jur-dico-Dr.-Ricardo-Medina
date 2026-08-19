export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  badge: string;
  iconName: string;
  timeframe: string;
  description: string;
  bullets: string[];
  fullDetail: string;
  requirements: string[];
  steps: string[];
  deliverables: string[];
  category: 'societario' | 'contratos' | 'marcas' | 'reestructuracion';
}

export interface LegalCredential {
  institution: string;
  registration: string;
  jurisdiction: string;
  icon: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface BookingFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceType: string;
  modality: 'presencial' | 'virtual';
  date: string;
  timeSlot: string;
  notes: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type?: 'info' | 'success' | 'warning';
}
