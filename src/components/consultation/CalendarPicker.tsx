'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { getAvailableDates } from '@/lib/consultationService';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

interface CalendarPickerProps {
  selectedDate: string;
  onSelect: (date: string) => void;
}

export default function CalendarPicker({ selectedDate, onSelect }: CalendarPickerProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDates = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const dates = await getAvailableDates(currentMonth.getMonth() + 1, currentMonth.getFullYear());
      setAvailableDates(dates);
    } catch (err) {
      setError('Failed to load available dates. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentMonth.getMonth(), currentMonth.getFullYear()]);

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  // Calendar generation logic
  const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  const firstDay = getFirstDayOfMonth(currentMonth.getFullYear(), currentMonth.getMonth());
  
  const today = new Date();
  const isToday = (d: number) => 
    today.getDate() === d && 
    today.getMonth() === currentMonth.getMonth() && 
    today.getFullYear() === currentMonth.getFullYear();

  const isPast = (d: number) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d);
    date.setHours(23, 59, 59, 999);
    return date < today;
  };

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  return (
    <div className="w-full">
      <div className="mb-5">
        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] font-bold font-serif text-[#1F2937] mb-1 leading-tight">
          Choose a date
        </h2>
        <p className="text-[13px] sm:text-[14px] text-gray-500">
          Select an available date for your consultation.
        </p>
      </div>

      <div className="bg-white rounded-[16px] p-4 sm:p-5 border border-gray-100 shadow-sm max-w-md mx-auto">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={handlePrevMonth}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
            disabled={currentMonth.getMonth() === today.getMonth() && currentMonth.getFullYear() === today.getFullYear()}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h3 className="text-[16px] font-bold text-[#1F2937]">
            {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
          </h3>
          <button 
            onClick={handleNextMonth}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-600"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {error ? (
          <div className="text-center py-10">
            <p className="text-[#B91C1C] text-[14px] mb-4">{error}</p>
            <Button variant="secondary" onClick={fetchDates}>Retry</Button>
          </div>
        ) : (
          <>
            {/* Days Header */}
            <div className="grid grid-cols-7 mb-2">
              {weekDays.map(day => (
                <div key={day} className="text-center text-[11px] font-bold text-gray-400 uppercase tracking-wider py-1">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-y-1 gap-x-1 relative">
              {isLoading && (
                <div className="absolute inset-0 bg-white/60 z-10 flex items-center justify-center backdrop-blur-[1px]">
                  <Loader2 className="w-8 h-8 animate-spin text-[#B91C1C]" />
                </div>
              )}
              
              {blanks.map(blank => (
                <div key={`blank-${blank}`} className="h-9"></div>
              ))}
              
              {days.map(day => {
                const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const past = isPast(day);
                const available = availableDates.includes(dateStr) && !past;
                const selected = selectedDate === dateStr;
                const todayFlag = isToday(day);

                return (
                  <div key={day} className="flex justify-center">
                    <button
                      disabled={!available && !selected}
                      onClick={() => available && onSelect(dateStr)}
                      className={cn(
                        "w-9 h-9 rounded-full flex items-center justify-center text-[13px] transition-all",
                        selected && "bg-[#B91C1C] text-white font-bold",
                        available && !selected && "bg-white text-[#1F2937] hover:bg-[#FEF2F2] hover:text-[#B91C1C] cursor-pointer font-medium",
                        !available && !selected && !past && "text-gray-300 cursor-not-allowed",
                        past && !selected && "text-gray-200 cursor-not-allowed",
                        todayFlag && !selected && "ring-1 ring-[#B91C1C]/30"
                      )}
                    >
                      {day}
                    </button>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
