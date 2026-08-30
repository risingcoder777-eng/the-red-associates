'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { ConsultationStepConfig } from '@/types';
import { cn } from '@/lib/utils';

interface StepIndicatorProps {
  currentStep: number;
  steps: ConsultationStepConfig[];
}

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  // Safe fallback if steps aren't provided
  const validSteps = steps?.length ? steps : Array.from({ length: 6 }, (_, i) => ({ id: i + 1, label: `Step ${i + 1}`, key: `step${i + 1}` }));
  const currentStepName = validSteps[currentStep - 1]?.label || 'Current Step';

  return (
    <div className="w-full mb-8">
      {/* Mobile view */}
      <div className="sm:hidden flex flex-col items-center justify-center text-center">
        <span className="text-[#B91C1C] text-[12px] font-bold tracking-[0.12em] uppercase flex items-center gap-2 mb-1">
          <span className="w-6 h-px bg-[#B91C1C]"></span>
          Step {currentStep} of {validSteps.length}
          <span className="w-6 h-px bg-[#B91C1C]"></span>
        </span>
        <h3 className="font-bold text-[#1F2937] text-[16px]">{currentStepName}</h3>
      </div>

      {/* Desktop view */}
      <div className="hidden sm:flex items-center justify-between relative w-full px-4">
        {/* Connecting lines background */}
        <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-gray-200 -z-10 translate-y-[-16px] mx-8" />
        
        {/* Active/Completed connecting line overlay */}
        <motion.div 
          className="absolute top-1/2 left-0 h-[2px] bg-[#B91C1C] -z-10 translate-y-[-16px] mx-8 origin-left"
          initial={{ width: 0 }}
          animate={{ width: `${((currentStep - 1) / (validSteps.length - 1)) * 100}%` }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        />

        {validSteps.map((step, index) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;
          const isUpcoming = step.id > currentStep;

          return (
            <div key={step.id} className="flex flex-col items-center relative gap-3 w-20">
              <motion.div
                initial={false}
                animate={{
                  backgroundColor: isCompleted || isActive ? '#B91C1C' : '#F3F4F6',
                  color: isCompleted || isActive ? '#FFFFFF' : '#9CA3AF',
                  scale: isActive ? 1.1 : 1,
                }}
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold relative z-10 transition-colors",
                  isUpcoming && "border-2 border-white"
                )}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : step.id}
                
                {/* Pulsing ring for active state */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full border border-[#B91C1C]"
                    initial={{ opacity: 1, scale: 1 }}
                    animate={{ opacity: 0, scale: 1.5 }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
              </motion.div>
              
              <span className={cn(
                "text-[11px] font-bold uppercase tracking-wider text-center absolute top-10 whitespace-nowrap",
                isActive ? "text-[#B91C1C]" : isCompleted ? "text-gray-700" : "text-gray-400"
              )}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
