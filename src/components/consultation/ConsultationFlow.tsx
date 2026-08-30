'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { createBooking } from '@/lib/consultationService';
import { validateName, validateIndianPhone, validateEmail } from '@/lib/validate';
import { ConsultationFormData, BookingResult } from '@/types';
import { consultationSteps } from '@/data/consultation';
import { Button } from '@/components/ui/Button';
import { Loader2 } from 'lucide-react';

// Step Components
import StepIndicator from './StepIndicator';
import LegalAreaSelector from './LegalAreaSelector';
import CalendarPicker from './CalendarPicker';
import TimeSlotPicker from './TimeSlotPicker';
import ConsultationModeSelector from './ConsultationModeSelector';
import ClientDetailsForm from './ClientDetailsForm';
import ConsultationReview from './ConsultationReview';
import ConfirmationScreen from './ConfirmationScreen';

export default function ConsultationFlow() {
  const [currentStep, setCurrentStep] = useState(1);
  const [direction, setDirection] = useState(0); // 1 for forward, -1 for backward

  const [formData, setFormData] = useState<ConsultationFormData>({
    legalArea: '',
    date: '',
    time: '',
    consultationMode: '',
    clientName: '',
    clientPhone: '',
    clientEmail: '',
    clientMessage: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Validate current step before allowing to proceed
  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.legalArea !== '';
      case 2:
        return formData.date !== '';
      case 3:
        return formData.time !== '';
      case 4:
        return formData.consultationMode === 'online' || formData.consultationMode === 'in-person';
      case 5:
        return (
          validateName(formData.clientName).valid &&
          validateIndianPhone(formData.clientPhone).valid &&
          validateEmail(formData.clientEmail).valid
        );
      case 6:
        return true;
      default:
        return false;
    }
  };

  const handleNext = async () => {
    if (!isStepValid()) return;
    setError(null);
    
    // Re-validate time slot availability before moving to step 6 (review)
    if (currentStep === 5) {
      setIsSubmitting(true);
      try {
        const { getAvailableSlots } = await import('@/lib/consultationService');
        const slots = await getAvailableSlots(formData.date);
        const selectedSlot = slots.find(s => s.time === formData.time);
        
        if (!selectedSlot || !selectedSlot.available) {
          setError('The selected time slot is no longer available. Please choose another slot.');
          setDirection(-1);
          setCurrentStep(3); // Send back to time slot picker
          updateFormData({ time: '' }); // Clear the selected time
          setIsSubmitting(false);
          return;
        }
      } catch (err) {
        console.error('Failed to revalidate time slot:', err);
        // Continue anyway if validation fails - let final booking handle it
      } finally {
        setIsSubmitting(false);
      }
    }
    
    setDirection(1);
    setCurrentStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setError(null);
    setDirection(-1);
    setCurrentStep((prev) => prev - 1);
  };

  const handleConfirm = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      const result = await createBooking(formData);
      setBookingResult(result);
      if (result.success) {
        setShowConfirmation(true);
      } else {
        setError(result.error || 'Unable to complete your booking. Please try again.');
        if (result.error?.toLowerCase().includes('no longer available') || 
            result.error?.toLowerCase().includes('slot taken') ||
            result.error?.toLowerCase().includes('already passed')) {
          setDirection(-1);
          setCurrentStep(3); // Send back to time slot picker
          updateFormData({ time: '' }); // Clear the selected time
        }
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred while booking. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (data: Partial<ConsultationFormData>) => {
    setError(null);
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const steps = consultationSteps || Array.from({ length: 6 }, (_, i) => ({ id: i + 1, label: `Step ${i + 1}`, key: `step${i + 1}` }));

  if (showConfirmation && bookingResult) {
    return (
      <div className="bg-white rounded-[24px] p-6 lg:p-8 border border-gray-100 shadow-sm">
        <ConfirmationScreen
          bookingId={bookingResult.bookingId || 'TRA-PENDING'}
          formData={formData}
          meetLink={bookingResult.meetLink}
        />
      </div>
    );
  }

  // Clamp currentStep to the valid range to guard against any state anomalies
  const totalSteps = steps.length;
  const safeStep = Math.min(Math.max(currentStep, 1), totalSteps);

  return (
    <div className="bg-white rounded-[24px] p-5 sm:p-6 lg:p-8 border border-gray-100 shadow-sm">
      <StepIndicator currentStep={safeStep} steps={steps} />

      {error && (
        <div className="mb-5 p-3 bg-red-50 text-[#B91C1C] text-[13px] font-medium rounded-[10px] border border-red-100">
          {error}
        </div>
      )}

      <div className="relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={safeStep}
            custom={direction}
            initial={{ opacity: 0, x: direction > 0 ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction > 0 ? -30 : 30 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="w-full"
          >
            {safeStep === 1 && (
              <LegalAreaSelector
                selectedArea={formData.legalArea}
                onSelect={(area) => updateFormData({ legalArea: area })}
              />
            )}

            {safeStep === 2 && (
              <CalendarPicker
                selectedDate={formData.date}
                onSelect={(date) => updateFormData({ date })}
              />
            )}

            {safeStep === 3 && (
              <TimeSlotPicker
                selectedDate={formData.date}
                selectedTime={formData.time}
                onSelect={(time) => updateFormData({ time })}
              />
            )}

            {safeStep === 4 && (
              <ConsultationModeSelector
                selectedMode={formData.consultationMode}
                onSelect={(mode) => updateFormData({ consultationMode: mode })}
              />
            )}

            {safeStep === 5 && (
              <ClientDetailsForm
                formData={{
                  clientName: formData.clientName,
                  clientPhone: formData.clientPhone,
                  clientEmail: formData.clientEmail,
                  clientMessage: formData.clientMessage || '',
                }}
                onChange={(data) => updateFormData(data)}
              />
            )}

            {safeStep === 6 && (
              <ConsultationReview
                formData={formData}
                onConfirm={handleConfirm}
                onBack={handleBack}
                isSubmitting={isSubmitting}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation — sits immediately after content, no forced gap */}
      <div className="mt-6 pt-5 border-t border-gray-100 flex items-center justify-between gap-3">
        <div>
          {safeStep > 1 && (
            <button
              onClick={handleBack}
              className="text-[12px] sm:text-[13px] font-bold uppercase tracking-wider text-gray-500 hover:text-[#1F2937] transition-colors"
            >
              ← Back
            </button>
          )}
        </div>

        <div>
          {safeStep < totalSteps ? (
            <Button
              variant="primary"
              onClick={handleNext}
              disabled={!isStepValid() || isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin inline" />
                  Verifying...
                </>
              ) : (
                'Continue →'
              )}
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleConfirm}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin inline" />
                  Confirming...
                </>
              ) : (
                'Confirm Consultation'
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
