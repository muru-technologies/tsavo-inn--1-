import React, { useState } from 'react';
import { useCurrency } from '../context/CurrencyContext';
import { OFFICIAL_RATE_CARD, OFFICIAL_MEAL_RATES } from '../data/rates';
import { FileText, Percent, Utensils, CheckCircle2, Info } from 'lucide-react';

export const OfficialRateCardView: React.FC = () => {
  const { residency, setResidency } = useCurrency();
  const [discountTab, setDiscountTab] = useState<'rackRate' | 'discount5' | 'discount10' | 'discount15'>('rackRate');

  return (
    <div
      id="official-rate-sheet-card"
      className="bg-[#18251e] border border-[#E8DDC7]/25 p-6 sm:p-8 shadow-2xl space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8DDC7]/15 pb-5">
        <div>
          <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-[#B68A52] font-semibold flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5" />
            <span>OFFICIAL HOTEL TARIFF</span>
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl text-[#E8DDC7] font-light mt-1">
            Tsavo Inn Published Room Rates
          </h3>
          <p className="font-sans text-xs text-[#E8DDC7]/70 mt-1 font-light">
            {residency === 'resident'
              ? 'Published rates for Kenyan Residents in Kenya Shillings (KSh) with meal plans & advance discounts.'
              : 'Published rates for Non-Residents in US Dollars (USD $) with comprehensive meal plans.'}
          </p>
          <p className="font-sans text-xs text-[#E8DDC7] mt-2">All standard room rates include Bed &amp; Breakfast. Half Board and Full Board are optional meal-plan upgrades.</p>
        </div>

        {/* Residency Switcher */}
        <div className="inline-flex p-1 bg-[#101914] border border-[#E8DDC7]/20 self-start sm:self-center">
          <button
            type="button"
            onClick={() => setResidency('resident')}
            className={`px-3.5 py-2 text-xs font-sans uppercase tracking-wider transition-all ${
              residency === 'resident'
                ? 'bg-[#E8DDC7] text-[#101914] font-semibold'
                : 'text-[#E8DDC7]/70 hover:text-white'
            }`}
          >
            🇰🇪 Kenyan Resident (KSh)
          </button>
          <button
            type="button"
            onClick={() => setResidency('non-resident')}
            className={`px-3.5 py-2 text-xs font-sans uppercase tracking-wider transition-all ${
              residency === 'non-resident'
                ? 'bg-[#E8DDC7] text-[#101914] font-semibold'
                : 'text-[#E8DDC7]/70 hover:text-white'
            }`}
          >
            🌐 Non-Resident (USD $)
          </button>
        </div>
      </div>

      {/* Kenyan Resident Table */}
      {residency === 'resident' ? (
        <div className="space-y-4">
          {/* Discount Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-sans uppercase tracking-wider text-[#E8DDC7]/70 flex items-center gap-1">
              <Percent className="w-3.5 h-3.5 text-[#B68A52]" />
              <span>Discount Tier:</span>
            </span>
            {[
              { id: 'rackRate', label: 'Standard Rate' },
              { id: 'discount5', label: '5% Discount' },
              { id: 'discount10', label: '10% Discount' },
              { id: 'discount15', label: '15% Discount' },
            ].map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDiscountTab(d.id as any)}
                className={`px-3 py-1 text-xs font-sans uppercase tracking-wider transition-all ${
                  discountTab === d.id
                    ? 'bg-[#B68A52] text-[#101914] font-semibold'
                    : 'bg-[#101914] text-[#E8DDC7]/70 hover:text-white border border-[#E8DDC7]/15'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          {/* Table Container */}
          <div className="overflow-x-auto border border-[#E8DDC7]/15">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="bg-[#101914] border-b border-[#E8DDC7]/20 text-[#B68A52] uppercase tracking-wider text-[11px]">
                  <th className="p-3.5 font-semibold">Room Category</th>
                  <th className="p-3.5 font-semibold">Bed & Breakfast (standard)</th>
                  <th className="p-3.5 font-semibold">Half Board Upgrade</th>
                  <th className="p-3.5 font-semibold">Full Board Upgrade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDC7]/10 text-[#E8DDC7]/90">
                {(['single', 'double', 'triple'] as const).map((key) => {
                  const cat = OFFICIAL_RATE_CARD[key];
                  const rates = cat.resident[discountTab];
                  return (
                    <tr key={key} className="hover:bg-[#101914]/50 transition-colors">
                      <td className="p-3.5 font-medium">
                        <div className="text-[#E8DDC7] text-sm font-serif">{cat.displayName}</div>
                        <div className="text-[10px] text-[#E8DDC7]/50">{cat.occupancyDescription}</div>
                      </td>
                      <td className="p-3.5 font-mono text-[#E8DDC7]">
                        KSh {rates.bb.toLocaleString()}
                      </td>
                      <td className="p-3.5 font-mono text-[#E8DDC7]">
                        KSh {rates.hb.toLocaleString()}
                      </td>
                      <td className="p-3.5 font-mono text-[#B68A52] font-semibold">
                        KSh {rates.fb.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] font-sans text-[#E8DDC7]/60 italic">
            * All resident rates are quoted in Kenya Shillings (KSh) per night and include prevailing government taxes.
          </p>
        </div>
      ) : (
        /* Non-Resident USD Table */
        <div className="space-y-4">
          <div className="overflow-x-auto border border-[#E8DDC7]/15">
            <table className="w-full text-left text-xs font-sans border-collapse">
              <thead>
                <tr className="bg-[#101914] border-b border-[#E8DDC7]/20 text-[#B68A52] uppercase tracking-wider text-[11px]">
                  <th className="p-3.5 font-semibold">Room Category</th>
                  <th className="p-3.5 font-semibold">Bed & Breakfast (standard)</th>
                  <th className="p-3.5 font-semibold">Half Board Upgrade</th>
                  <th className="p-3.5 font-semibold">Full Board Upgrade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8DDC7]/10 text-[#E8DDC7]/90">
                {(['single', 'double', 'triple'] as const).map((key) => {
                  const cat = OFFICIAL_RATE_CARD[key];
                  const rates = cat.nonResident;
                  return (
                    <tr key={key} className="hover:bg-[#101914]/50 transition-colors">
                      <td className="p-3.5 font-medium">
                        <div className="text-[#E8DDC7] text-sm font-serif">{cat.displayName}</div>
                        <div className="text-[10px] text-[#E8DDC7]/50">{cat.occupancyDescription}</div>
                      </td>
                      <td className="p-3.5 font-mono text-[#E8DDC7]">
                        ${rates.bb} USD
                      </td>
                      <td className="p-3.5 font-mono text-[#E8DDC7]">
                        ${rates.hb} USD
                      </td>
                      <td className="p-3.5 font-mono text-[#B68A52] font-semibold">
                        ${rates.fb} USD
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] font-sans text-[#E8DDC7]/60 italic">
            * Non-resident rates are quoted in US Dollars (USD) per night.
          </p>
        </div>
      )}

      {/* Official Meals Tariffs (KSh) */}
      <div className="pt-4 border-t border-[#E8DDC7]/15">
        <div className="flex items-center gap-2 mb-3">
          <Utensils className="w-4 h-4 text-[#B68A52]" />
          <h4 className="font-serif text-lg text-[#E8DDC7] font-light">
            Separate Restaurant Meal Tariffs (KSh)
          </h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-[#101914] p-3 border border-[#E8DDC7]/10">
            <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 block">
              Breakfast (separate restaurant order)
            </span>
            <span className="font-serif text-lg text-[#E8DDC7] font-medium">
              {OFFICIAL_MEAL_RATES.breakfast.priceFormatted}
            </span>
          </div>
          <div className="bg-[#101914] p-3 border border-[#E8DDC7]/10">
            <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 block">
              Lunch
            </span>
            <span className="font-serif text-lg text-[#E8DDC7] font-medium">
              {OFFICIAL_MEAL_RATES.lunch.priceFormatted}
            </span>
          </div>
          <div className="bg-[#101914] p-3 border border-[#E8DDC7]/10">
            <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 block">
              Dinner
            </span>
            <span className="font-serif text-lg text-[#E8DDC7] font-medium">
              {OFFICIAL_MEAL_RATES.dinner.priceFormatted}
            </span>
          </div>
          <div className="bg-[#101914] p-3 border border-[#E8DDC7]/10">
            <span className="text-[10px] uppercase tracking-wider text-[#E8DDC7]/60 block">
              Morning / Afternoon Tea
            </span>
            <span className="font-serif text-lg text-[#E8DDC7] font-medium">
              {OFFICIAL_MEAL_RATES.tea.priceFormatted}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
