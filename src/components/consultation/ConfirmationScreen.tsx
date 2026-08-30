'use client';

import { Check } from 'lucide-react';
import Link from 'next/link';
import { ConsultationFormData } from '@/types';
import { Button } from '@/components/ui/Button';

interface ConfirmationScreenProps {
  bookingId: string;
  formData: ConsultationFormData;
  meetLink?: string;
}

export default function ConfirmationScreen({ bookingId, formData, meetLink }: ConfirmationScreenProps) {
  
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

  return (
    <div className="w-full flex flex-col items-center text-center py-8">
      {/* Success Icon */}
      <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-6">
        <Check className="w-10 h-10 text-green-500" />
      </div>

      <h2 className="text-[28px] md:text-[36px] font-bold font-serif text-[#1F2937] mb-4">
        Consultation Request Received
      </h2>

      <div className="inline-flex bg-[#FEF2F2] text-[#B91C1C] px-4 py-2 rounded-full text-[13px] font-bold mb-8">
        Booking ID: {bookingId}
      </div>

      {/* Summary Card */}
      <div className="bg-white rounded-[20px] border border-gray-100 overflow-hidden mb-8 shadow-sm w-full max-w-lg text-left">
        <div className="flex flex-col sm:flex-row justify-between px-6 py-4 border-b border-gray-50">
          <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">Legal Area</span>
          <span className="text-[14px] font-bold text-[#1F2937]">{formData.legalArea}</span>
        </div>
        <div className="flex flex-col sm:flex-row justify-between px-6 py-4 border-b border-gray-50">
          <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">Date</span>
          <span className="text-[14px] font-bold text-[#1F2937]">{formatDate(formData.date)}</span>
        </div>
        <div className="flex flex-col sm:flex-row justify-between px-6 py-4 border-b border-gray-50">
          <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">Time</span>
          <span className="text-[14px] font-bold text-[#1F2937]">{formData.time}</span>
        </div>
        <div className="flex flex-col sm:flex-row justify-between px-6 py-4">
          <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">Mode</span>
          <span className="text-[14px] font-bold text-[#1F2937]">{getModeLabel(formData.consultationMode)}</span>
        </div>
      </div>

      {/* Dynamic Content based on Mode */}
      <div className="w-full max-w-lg bg-gray-50 rounded-[16px] p-6 mb-8 border border-gray-100">
        {formData.consultationMode === 'online' ? (
          <div className="flex flex-col items-center">
            <p className="text-[14px] font-bold text-[#1F2937] mb-2">Online Consultation Confirmed</p>
            <p className="text-[13px] text-gray-500 text-center">
              A Google Meet link and calendar invite have been sent to your email. Please check your inbox for the meeting details.
            </p>
          </div>
        ) : formData.consultationMode === 'in-person' ? (
          <div className="flex flex-col items-center">
            <p className="text-[14px] font-bold text-[#1F2937] mb-2">In-Person Office Visit</p>
            <p className="text-[14px] text-gray-600 text-center mb-1">
              123 Legal Chambers, Connaught Place, New Delhi - 110001
            </p>
            <p className="text-[12px] text-gray-400 mb-4">Please arrive 10 minutes before your appointment.</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Connaught+Place+New+Delhi+110001"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#B91C1C] text-white font-bold text-[13px] uppercase tracking-wider rounded-lg hover:bg-[#991B1B] transition-colors shadow-md"
            >
              Get Directions →
            </a>
            <p className="text-[11px] text-gray-400 mt-3">A calendar invite and confirmation email have been sent to your inbox.</p>
          </div>
        ) : null}
      </div>

      <p className="text-[14px] text-gray-500 mb-8 max-w-md">
        Our team will review your request and contact you to confirm your consultation.
      </p>

      {/* Bottom Links */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Link href="/">
          <Button variant="secondary">Back to Home</Button>
        </Link>
        <Button 
          variant="primary" 
          onClick={() => window.location.reload()}
        >
          Send Another Enquiry
        </Button>
      </div>
    </div>
  );
}
