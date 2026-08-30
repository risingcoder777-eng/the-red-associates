'use client';

import { Scale, Shield, Building2, Heart, Briefcase, FileText, Lightbulb, Handshake, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { legalAreaOptions } from '@/data/consultation';

/**
 * Icon mapping must match the exact strings in legalAreaOptions
 * (see src/data/consultation.ts)
 */
const IconMap: Record<string, React.ElementType> = {
  'Civil & Property Litigation': Scale,
  'Criminal Litigation': Shield,
  'Commercial & Corporate Litigation': Building2,
  'Family & Matrimonial Litigation': Heart,
  'Labour & Employment Litigation': Briefcase,
  'Tax Litigation': FileText,
  'Intellectual Property Litigation': Lightbulb,
  'Alternative Dispute Resolution (ADR)': Handshake,
  'Other': HelpCircle,
};

interface LegalAreaSelectorProps {
  selectedArea: string;
  onSelect: (area: string) => void;
}

export default function LegalAreaSelector({ selectedArea, onSelect }: LegalAreaSelectorProps) {
  const options = Array.isArray(legalAreaOptions) && legalAreaOptions.length > 0
    ? legalAreaOptions
    : Object.keys(IconMap);

  return (
    <div className="w-full">
      <div className="mb-4">
        <h2 className="text-[20px] sm:text-[26px] md:text-[30px] font-bold font-serif text-[#1F2937] mb-1 leading-tight">
          How can we help you?
        </h2>
        <p className="text-[12px] sm:text-[13px] text-gray-500">
          Select the area of law that best describes your matter.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
        {options.map((areaOption) => {
          const areaName = typeof areaOption === 'string' ? areaOption : (areaOption as any).name || 'Unknown Area';
          const isSelected = selectedArea === areaName;
          const Icon = IconMap[areaName] || Scale;

          return (
            <button
              key={areaName}
              type="button"
              onClick={() => onSelect(areaName)}
              aria-pressed={isSelected}
              className={cn(
                "rounded-[10px] p-2.5 sm:p-3 border cursor-pointer transition-all flex items-center sm:flex-col gap-2 sm:gap-2 text-left focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/40",
                isSelected
                  ? "bg-[#FEF2F2] border-[#B91C1C] shadow-[0_0_0_1px_#B91C1C]"
                  : "bg-white border-gray-200 hover:border-[#B91C1C]/40 hover:shadow-sm"
              )}
            >
              <div className={cn(
                "w-7 h-7 sm:w-9 sm:h-9 rounded-[8px] flex items-center justify-center transition-colors flex-shrink-0",
                isSelected ? "bg-[#B91C1C] text-white" : "bg-[#FEF2F2] text-[#B91C1C]"
              )}>
                <Icon className="w-[14px] h-[14px] sm:w-[18px] sm:h-[18px]" strokeWidth={1.75} />
              </div>
              <span className="text-[11px] sm:text-[13px] font-bold text-[#1F2937] leading-tight">
                {areaName}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
