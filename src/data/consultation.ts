import { ConsultationStepConfig } from '@/types';

export const consultationSteps: ConsultationStepConfig[] = [
  { id: 1, label: 'Matter', key: 'legalArea' },
  { id: 2, label: 'Date', key: 'date' },
  { id: 3, label: 'Time', key: 'time' },
  { id: 4, label: 'Meeting', key: 'consultationMode' },
  { id: 5, label: 'Details', key: 'details' },
  { id: 6, label: 'Confirm', key: 'confirm' },
];

export const legalAreaOptions = [
  'Civil & Property Litigation',
  'Criminal Litigation',
  'Commercial & Corporate Litigation',
  'Family & Matrimonial Litigation',
  'Labour & Employment Litigation',
  'Tax Litigation',
  'Intellectual Property Litigation',
  'Alternative Dispute Resolution (ADR)',
  'Other',
];
