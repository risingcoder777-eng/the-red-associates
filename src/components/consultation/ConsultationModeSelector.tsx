'use client';

import { Video, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ConsultationModeSelectorProps {
  selectedMode: 'online' | 'in-person' | '';
  onSelect: (mode: 'online' | 'in-person') => void;
}

export default function ConsultationModeSelector({ selectedMode, onSelect }: ConsultationModeSelectorProps) {
  const modes = [
    {
      id: 'online',
      icon: Video,
      title: 'Online',
      subtitle: 'Video consultation via Google Meet'
    },
    {
      id: 'in-person',
      icon: MapPin,
      title: 'In-Person',
      subtitle: 'Visit our office at New Delhi'
    }
  ] as const;

  return (
    <div className="w-full">
      <div className="mb-5">
        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-bold font-serif text-[#1F2937] mb-1 leading-tight">
          How would you like to meet?
        </h2>
        <p className="text-[13px] sm:text-[14px] text-gray-500">
          Select your preferred consultation format.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {modes.map((mode) => {
          const isSelected = selectedMode === mode.id;
          const Icon = mode.icon;

          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => onSelect(mode.id)}
              aria-pressed={isSelected}
              className={cn(
                "border rounded-[14px] p-4 cursor-pointer transition-all flex flex-col gap-3 text-left focus:outline-none focus:ring-2 focus:ring-[#B91C1C]/40",
                isSelected
                  ? "bg-[#FEF2F2] border-[#B91C1C] shadow-[0_0_0_1px_#B91C1C]"
                  : "bg-white border-gray-200 hover:border-[#B91C1C]/40 hover:shadow-sm"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-[10px] flex items-center justify-center transition-colors",
                isSelected ? "bg-[#B91C1C] text-white" : "bg-[#FEF2F2] text-[#B91C1C]"
              )}>
                <Icon size={20} strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="text-[15px] font-bold text-[#1F2937] mb-0.5">
                  {mode.title}
                </h3>
                <p className="text-[12px] text-gray-500 leading-relaxed">
                  {mode.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
