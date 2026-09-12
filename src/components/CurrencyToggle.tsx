import React from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { Globe, Check } from 'lucide-react';

interface CurrencyToggleProps {
  compact?: boolean;
  className?: string;
}

export const CurrencyToggle: React.FC<CurrencyToggleProps> = ({
  compact = false,
  className = '',
}) => {
  const { residency, setResidency } = useCurrency();

  if (compact) {
    return (
      <div
        id="currency-toggle-compact"
        className={`inline-flex items-center p-0.5 bg-[#101914] border border-[#E8DDC7]/25 text-[11px] font-sans ${className}`}
      >
        <button
          type="button"
          onClick={() => setResidency('resident')}
          className={`px-2.5 py-1 font-medium transition-all ${
            residency === 'resident'
              ? 'bg-[#B68A52] text-[#101914] font-semibold'
              : 'text-[#E8DDC7]/70 hover:text-[#E8DDC7]'
          }`}
          title="Kenyan Resident Rates in KSh"
        >
          🇰🇪 KSh
        </button>
        <button
          type="button"
          onClick={() => setResidency('non-resident')}
          className={`px-2.5 py-1 font-medium transition-all ${
            residency === 'non-resident'
              ? 'bg-[#B68A52] text-[#101914] font-semibold'
              : 'text-[#E8DDC7]/70 hover:text-[#E8DDC7]'
          }`}
          title="Non-Resident Rates in US Dollars"
        >
          USD $
        </button>
      </div>
    );
  }

  return (
    <div
      id="currency-residency-selector"
      className={`inline-flex items-center gap-1 bg-[#101914] border border-[#E8DDC7]/20 p-1 ${className}`}
    >
      <button
        type="button"
        onClick={() => setResidency('resident')}
        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans uppercase tracking-wider transition-all ${
          residency === 'resident'
            ? 'bg-[#E8DDC7] text-[#101914] font-semibold shadow-sm'
            : 'text-[#E8DDC7]/70 hover:text-white hover:bg-[#18251e]'
        }`}
      >
        <span>🇰🇪 Resident (KSh)</span>
      </button>

      <button
        type="button"
        onClick={() => setResidency('non-resident')}
        className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-sans uppercase tracking-wider transition-all ${
          residency === 'non-resident'
            ? 'bg-[#E8DDC7] text-[#101914] font-semibold shadow-sm'
            : 'text-[#E8DDC7]/70 hover:text-white hover:bg-[#18251e]'
        }`}
      >
        <Globe className="w-3 h-3 text-[#B68A52]" />
        <span>Non-Resident (USD $)</span>
      </button>
    </div>
  );
};
