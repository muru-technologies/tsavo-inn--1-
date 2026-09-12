import React, { createContext, useContext, useState, useEffect } from 'react';
import { ResidencyType, BoardPlan, OFFICIAL_RATE_CARD } from '../data/rates';

interface CurrencyContextType {
  residency: ResidencyType;
  setResidency: (r: ResidencyType) => void;
  toggleResidency: () => void;
  boardPlan: BoardPlan;
  setBoardPlan: (p: BoardPlan) => void;
  isResident: boolean;
  currencyCode: 'KES' | 'USD';
  currencySymbol: 'KSh' | '$';
  formatPrice: (amountKsh: number, amountUsd: number) => string;
  getRoomPrice: (
    rateCategory: 'single' | 'double' | 'triple',
    plan?: BoardPlan
  ) => {
    amount: number;
    currency: string;
    formatted: string;
    numericKsh: number;
    numericUsd: number;
    planName: string;
  };
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

const STORAGE_KEY = 'tsavo_inn_residency_pref';

export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [residency, setResidencyState] = useState<ResidencyType>('resident');
  const [boardPlan, setBoardPlan] = useState<BoardPlan>('bb');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as ResidencyType | null;
      if (saved === 'resident' || saved === 'non-resident') {
        setResidencyState(saved);
      }
    } catch {
      // Ignore local storage error in restricted contexts
    }
  }, []);

  const setResidency = (r: ResidencyType) => {
    setResidencyState(r);
    try {
      localStorage.setItem(STORAGE_KEY, r);
    } catch {
      // Ignore
    }
  };

  const toggleResidency = () => {
    setResidency(residency === 'resident' ? 'non-resident' : 'resident');
  };

  const isResident = residency === 'resident';
  const currencyCode = isResident ? 'KES' : 'USD';
  const currencySymbol = isResident ? 'KSh' : '$';

  const formatPrice = (amountKsh: number, amountUsd: number): string => {
    if (isResident) {
      return `KSh ${amountKsh.toLocaleString()}`;
    }
    return `$${amountUsd} USD`;
  };

  const getRoomPrice = (
    rateCategory: 'single' | 'double' | 'triple',
    plan: BoardPlan = boardPlan
  ) => {
    const cat = OFFICIAL_RATE_CARD[rateCategory] || OFFICIAL_RATE_CARD.double;
    const residentAmount = cat.resident.rackRate[plan];
    const nonResidentAmount = cat.nonResident[plan];

    const planNames: Record<BoardPlan, string> = {
      bb: 'Bed & Breakfast',
      hb: 'Half Board',
      fb: 'Full Board',
    };

    if (isResident) {
      return {
        amount: residentAmount,
        currency: 'KSh',
        formatted: `KSh ${residentAmount.toLocaleString()}`,
        numericKsh: residentAmount,
        numericUsd: nonResidentAmount,
        planName: planNames[plan],
      };
    }

    return {
      amount: nonResidentAmount,
      currency: 'USD',
      formatted: `$${nonResidentAmount} USD`,
      numericKsh: residentAmount,
      numericUsd: nonResidentAmount,
      planName: planNames[plan],
    };
  };

  return (
    <CurrencyContext.Provider
      value={{
        residency,
        setResidency,
        toggleResidency,
        boardPlan,
        setBoardPlan,
        isResident,
        currencyCode,
        currencySymbol,
        formatPrice,
        getRoomPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};

export function useCurrency(): CurrencyContextType {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}
