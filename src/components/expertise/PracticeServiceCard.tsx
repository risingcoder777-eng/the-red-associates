import React from 'react';
import { MessageSquare, Search, Target, Shield, Handshake, FileText, LucideIcon } from 'lucide-react';
import { PracticeService } from '@/types';

const IconMap: Record<string, LucideIcon> = {
  MessageSquare,
  Search,
  Target,
  Shield,
  Handshake,
  FileText,
};

interface PracticeServiceCardProps {
  service: PracticeService;
}

export function PracticeServiceCard({ service }: PracticeServiceCardProps) {
  const IconComponent = IconMap[service.icon] || MessageSquare;

  return (
    <div className="bg-white rounded-[20px] p-7 border border-gray-100 hover:border-[#B91C1C]/20 hover:shadow-md transition-all duration-200 group">
      <div className="w-12 h-12 rounded-[12px] bg-[#FEF2F2] flex items-center justify-center mb-4 group-hover:bg-[#B91C1C] transition-colors duration-200">
        <IconComponent className="text-[#B91C1C] group-hover:text-white transition-colors duration-200" size={22} strokeWidth={1.75} />
      </div>
      <h3 className="text-[16px] font-bold text-[#1F2937] mb-2">{service.title}</h3>
      <p className="text-[13px] text-gray-500 leading-[1.7]">{service.description}</p>
    </div>
  );
}
