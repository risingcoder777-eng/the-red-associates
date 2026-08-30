'use client';

import { Loader2 } from 'lucide-react';
import { ConsultationFormData } from '@/types';
import { Button } from '@/components/ui/Button';

interface ConsultationReviewProps {
  formData: ConsultationFormData;
  onConfirm: () => void;
  onBack: () => void;
  isSubmitting: boolean;
}

export default function ConsultationReview({ formData, onConfirm, onBack, isSubmitting }: ConsultationReviewProps) {
  
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getModeLabel = (mode: string) => {
    if (mode === 'online') return 'Online — Video Call';
    if (mode === 'in-person') return 'In-Person — Office Visit';
    return mode;
  };

  const rows: Array<[string, string]> = [
    ['Legal Area', formData.legalArea],
    ['Date', formatDate(formData.date)],
    ['Time', formData.time],
    ['Mode', getModeLabel(formData.consultationMode)],
    ['Name', formData.clientName],
    ['Email', formData.clientEmail],
    ['Phone', formData.clientPhone],
  ];

  return (
    <div className="w-full">
      <div className="mb-4">
        <h2 className="text-[22px] sm:text-[26px] md:text-[30px] font-bold font-serif text-[#1F2937] mb-1 leading-tight">
          Review your request
        </h2>
        <p className="text-[12px] sm:text-[13px] text-gray-500">
          Please verify your details before confirming.
        </p>
      </div>

      <div className="bg-white rounded-[14px] border border-gray-100 overflow-hidden shadow-sm">
        {rows.map(([label, value], i) => (
          <div
            key={label}
            className={`flex justify-between items-start gap-3 px-4 sm:px-5 py-2.5 ${i < rows.length - 1 ? 'border-b border-gray-50' : ''}`}
          >
            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider flex-shrink-0">{label}</span>
            <span className="text-[13px] font-bold text-[#1F2937] text-right break-words">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
