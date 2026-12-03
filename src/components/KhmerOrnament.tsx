import React from 'react';

interface KhmerOrnamentProps {
  type?: 'top-crown' | 'divider' | 'corner' | 'badge' | 'line-accent' | 'kbach-frame';
  className?: string;
}

export const KhmerOrnament: React.FC<KhmerOrnamentProps> = ({ type = 'divider', className = '' }) => {
  // 1. Traditional Khmer Crown Emblem (Kbach Phni Tes / Crown of Blessing)
  if (type === 'top-crown') {
    return null;
  }

  // 2. Traditional Kbach Phni Tes Center Divider
  if (type === 'divider') {
    return (
      <div className={`flex items-center justify-center my-6 gap-3 ${className}`}>
        <div className="h-[1.5px] w-16 md:w-28 bg-gradient-to-r from-transparent via-[#B88A3B] to-[#B88A3B]/60" />
        
        <svg width="48" height="24" viewBox="0 0 48 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Center Kbach Lotus Motif */}
          <path d="M24 2C26 7 30 11 36 12C30 13 26 17 24 22C22 17 18 13 12 12C18 11 22 7 24 2Z" fill="#B88A3B" />
          <path d="M24 6C25 9 28 11 31 12C28 13 25 15 24 18C23 15 20 13 17 12C20 11 23 9 24 6Z" fill="#DAB870" />
          <circle cx="24" cy="12" r="2" fill="#4B241F" />
          
          {/* Side Lotus Flourishes */}
          <circle cx="6" cy="12" r="3" fill="#DAB870" />
          <circle cx="42" cy="12" r="3" fill="#DAB870" />
          <path d="M9 12H12M36 12H39" stroke="#B88A3B" strokeWidth="1.5" strokeLinecap="round" />
        </svg>

        <div className="h-[1.5px] w-16 md:w-28 bg-gradient-to-l from-transparent via-[#B88A3B] to-[#B88A3B]/60" />
      </div>
    );
  }

  // 3. Kbach Corner Motif (For Cards)
  if (type === 'corner') {
    return (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <path d="M2 30V10C2 5.58172 5.58172 2 10 2H30" stroke="#B88A3B" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M6 26V12C6 8.68629 8.68629 6 12 6H26" stroke="#DAB870" strokeWidth="1" strokeLinecap="round" strokeDasharray="2 2" />
        <path d="M2 2L8 8M14 2L8 8M2 14L8 8" stroke="#B88A3B" strokeWidth="1.2" />
        <circle cx="8" cy="8" r="2" fill="#4B241F" />
      </svg>
    );
  }

  // 4. Kbach Medallion Badge
  if (type === 'badge') {
    return (
      <div className={`inline-flex items-center justify-center p-2 rounded-full border border-[#B88A3B]/40 bg-[#F7EEDC] shadow-sm ${className}`}>
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="14" cy="14" r="12" stroke="#B88A3B" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M14 4L17 11L24 14L17 17L14 24L11 17L4 14L11 11L14 4Z" fill="#DAB870" />
          <path d="M14 8L16 12L20 14L16 16L14 20L12 16L8 14L12 12L14 8Z" fill="#B88A3B" />
          <circle cx="14" cy="14" r="2" fill="#4B241F" />
        </svg>
      </div>
    );
  }

  // 5. Kbach Frame Outer Line
  if (type === 'kbach-frame') {
    return (
      <div className={`w-full flex items-center justify-between ${className}`}>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#B88A3B] to-[#DAB870]" />
        <div className="mx-2 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rotate-45 bg-[#B88A3B]" />
          <span className="w-2.5 h-2.5 rotate-45 bg-[#DAB870]" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#B88A3B]" />
        </div>
        <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#B88A3B] to-[#DAB870]" />
      </div>
    );
  }

  // Default Line Accent
  return (
    <div className={`flex items-center justify-center gap-3 w-full my-4 ${className}`}>
      <div className="h-[1px] flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#B88A3B]" />
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="16" height="16" rx="2" transform="rotate(45 12 12)" fill="#B88A3B" opacity="0.8" />
        <rect x="8" y="8" width="8" height="8" rx="1" transform="rotate(45 12 12)" fill="#DAB870" />
        <circle cx="12" cy="12" r="2" fill="#4B241F" />
      </svg>
      <div className="h-[1px] flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#B88A3B]" />
    </div>
  );
};
