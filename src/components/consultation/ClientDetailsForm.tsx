'use client';

import { useState } from 'react';
import { validateName, validateIndianPhone, validateEmail } from '@/lib/validate';

interface ClientDetails {
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  clientMessage: string;
}

interface ClientDetailsFormProps {
  formData: ClientDetails;
  onChange: (data: Partial<ClientDetails>) => void;
}

export default function ClientDetailsForm({ formData, onChange }: ClientDetailsFormProps) {
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onChange({ [name]: value });
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const nameValidation = touched.clientName ? validateName(formData.clientName) : { valid: true, error: '' };
  const phoneValidation = touched.clientPhone ? validateIndianPhone(formData.clientPhone) : { valid: true, error: '' };
  const emailValidation = touched.clientEmail ? validateEmail(formData.clientEmail) : { valid: true, error: '' };

  const inputStyles = "w-full px-3.5 py-2.5 rounded-[10px] border text-[14px] text-gray-700 placeholder:text-gray-300 focus:outline-none transition-colors bg-[#FAFAFA] focus:bg-white";
  const labelStyles = "block text-[11px] font-bold text-gray-600 mb-1 uppercase tracking-wider";
  const errorStyles = "text-[11px] text-red-500 mt-0.5 font-medium";

  const getInputBorder = (validation: { valid: boolean; error: string }, isTouched: boolean) => {
    if (!isTouched) return 'border-gray-200 focus:border-[#B91C1C]';
    return validation.valid ? 'border-green-300 focus:border-green-400' : 'border-red-300 focus:border-red-400';
  };

  return (
    <div className="w-full">
      <div className="mb-4">
        <h2 className="text-[22px] sm:text-[26px] md:text-[30px] font-bold font-serif text-[#1F2937] mb-1 leading-tight">
          Your details
        </h2>
        <p className="text-[12px] sm:text-[13px] text-gray-500">
          Please provide your contact information so we can reach you.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="col-span-1">
          <label htmlFor="clientName" className={labelStyles}>Full Name *</label>
          <input
            type="text"
            id="clientName"
            name="clientName"
            value={formData.clientName}
            onChange={handleChange}
            onBlur={() => handleBlur('clientName')}
            placeholder="Arvind Kumar"
            required
            maxLength={100}
            suppressHydrationWarning
            className={`${inputStyles} ${getInputBorder(nameValidation, touched.clientName || false)}`}
          />
          {touched.clientName && !nameValidation.valid && (
            <p className={errorStyles}>{nameValidation.error}</p>
          )}
        </div>

        <div className="col-span-1">
          <label htmlFor="clientPhone" className={labelStyles}>
            Phone * <span className="text-gray-400 normal-case tracking-normal font-normal">(Indian mobile)</span>
          </label>
          <input
            type="tel"
            id="clientPhone"
            name="clientPhone"
            value={formData.clientPhone}
            onChange={handleChange}
            onBlur={() => handleBlur('clientPhone')}
            placeholder="+91 98765 43210"
            required
            maxLength={15}
            suppressHydrationWarning
            className={`${inputStyles} ${getInputBorder(phoneValidation, touched.clientPhone || false)}`}
          />
          {touched.clientPhone && !phoneValidation.valid && (
            <p className={errorStyles}>{phoneValidation.error}</p>
          )}
        </div>

        <div className="col-span-1 sm:col-span-2">
          <label htmlFor="clientEmail" className={labelStyles}>Email Address *</label>
          <input
            type="email"
            id="clientEmail"
            name="clientEmail"
            value={formData.clientEmail}
            onChange={handleChange}
            onBlur={() => handleBlur('clientEmail')}
            placeholder="name@example.com"
            required
            maxLength={254}
            suppressHydrationWarning
            className={`${inputStyles} ${getInputBorder(emailValidation, touched.clientEmail || false)}`}
          />
          {touched.clientEmail && !emailValidation.valid && (
            <p className={errorStyles}>{emailValidation.error}</p>
          )}
        </div>

        <div className="col-span-1 sm:col-span-2">
          <label htmlFor="clientMessage" className={labelStyles}>
            Message <span className="text-gray-400 normal-case tracking-normal font-normal">(Optional)</span>
          </label>
          <textarea
            id="clientMessage"
            name="clientMessage"
            value={formData.clientMessage}
            onChange={handleChange}
            placeholder="Briefly describe your legal situation..."
            rows={2}
            maxLength={1000}
            suppressHydrationWarning
            className={`${inputStyles} border-gray-200 focus:border-[#B91C1C] resize-none`}
          />
        </div>
      </div>
    </div>
  );
}
