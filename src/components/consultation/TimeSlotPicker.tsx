'use client';

import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { getAvailableSlots } from '@/lib/consultationService';
import { TimeSlot } from '@/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

interface TimeSlotPickerProps {
  selectedDate: string;
  selectedTime: string;
  onSelect: (time: string) => void;
}

export default function TimeSlotPicker({ selectedDate, selectedTime, onSelect }: TimeSlotPickerProps) {
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSlots = async () => {
    if (!selectedDate) return;
    setIsLoading(true);
    setError(null);
    try {
      const fetchedSlots = await getAvailableSlots(selectedDate);
      setSlots(fetchedSlots);
      
      // Check if the currently selected time is now unavailable
      if (selectedTime) {
        const selectedSlot = fetchedSlots.find(s => s.time === selectedTime);
        if (selectedSlot && !selectedSlot.available) {
          setError(`${selectedTime} is no longer available. Please select another time slot.`);
          onSelect(''); // Clear the selection
        }
      }
    } catch (err) {
      setError('Failed to load time slots. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSlots();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate]);
  
  // If we return to this step and selectedTime is empty, refresh slots
  useEffect(() => {
    if (!selectedTime && slots.length > 0) {
      fetchSlots();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedTime]);

  const formattedDate = selectedDate 
    ? new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    : '';

  return (
    <div className="w-full">
      <div className="mb-5">
        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-bold font-serif text-[#1F2937] mb-1 leading-tight">
          Choose a time
        </h2>
        <p className="text-[13px] sm:text-[14px] text-gray-500">
          Available slots for <span className="font-bold text-[#1F2937]">{formattedDate}</span>
        </p>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#B91C1C]" />
          <p className="text-gray-500 text-[13px]">Finding available times...</p>
        </div>
      ) : error ? (
        <div className="text-center py-6 bg-red-50 rounded-[14px]">
          <p className="text-[#B91C1C] text-[13px] mb-3">{error}</p>
          <Button variant="primary" onClick={fetchSlots}>Retry</Button>
        </div>
      ) : slots.length === 0 ? (
        <div className="text-center py-10 bg-gray-50 rounded-[14px] border border-gray-100">
          <p className="text-gray-500 text-[14px]">No available slots for this date.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {slots.map((slot) => {
            const isSelected = selectedTime === slot.time;
            return (
              <button
                key={slot.time}
                disabled={!slot.available && !isSelected}
                onClick={() => slot.available && onSelect(slot.time)}
                className={cn(
                  "rounded-[10px] py-2.5 px-3 text-center transition-all text-[14px] font-bold",
                  isSelected
                    ? "bg-[#B91C1C] text-white border-transparent"
                    : slot.available
                      ? "bg-white border border-gray-200 cursor-pointer hover:border-[#B91C1C] hover:bg-[#FEF2F2] text-[#1F2937]"
                      : "bg-gray-50 text-gray-300 cursor-not-allowed border-gray-100 line-through"
                )}
              >
                {slot.time}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
