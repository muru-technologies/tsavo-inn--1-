export type BoardPlan = 'bb' | 'hb' | 'fb'; // Bed & Breakfast | Half Board | Full Board
export type ResidencyType = 'resident' | 'non-resident';

export interface BoardRates {
  bb: number; // Bed & Breakfast
  hb: number; // Half Board
  fb: number; // Full Board
}

export interface ResidentRatesWithDiscounts {
  rackRate: BoardRates;
  discount5: BoardRates;
  discount10: BoardRates;
  discount15: BoardRates;
}

export interface OfficialRateCategory {
  type: 'single' | 'double' | 'triple';
  displayName: string;
  occupancyDescription: string;
  resident: ResidentRatesWithDiscounts;
  nonResident: BoardRates; // in USD
}

/**
 * Official Tsavo Inn Rate Card
 * Transcribed verbatim from official hotel rate sheet (non residence.jpeg)
 */
export const OFFICIAL_RATE_CARD: Record<'single' | 'double' | 'triple', OfficialRateCategory> = {
  single: {
    type: 'single',
    displayName: 'Single Room',
    occupancyDescription: 'Single Occupancy (1 Guest)',
    resident: {
      rackRate: { bb: 5336, hb: 6496, fb: 7656 },
      discount5: { bb: 5070, hb: 6170, fb: 7275 },
      discount10: { bb: 4800, hb: 5850, fb: 6890 },
      discount15: { bb: 4535, hb: 5520, fb: 6510 },
    },
    nonResident: {
      bb: 90,
      hb: 100,
      fb: 110,
    },
  },
  double: {
    type: 'double',
    displayName: 'Double Room',
    occupancyDescription: 'Double Occupancy (2 Guests)',
    resident: {
      rackRate: { bb: 7540, hb: 9860, fb: 12180 },
      discount5: { bb: 7165, hb: 9370, fb: 11570 },
      discount10: { bb: 6790, hb: 8875, fb: 10960 },
      discount15: { bb: 6410, hb: 8380, fb: 10355 },
    },
    nonResident: {
      bb: 120,
      hb: 140,
      fb: 160,
    },
  },
  triple: {
    type: 'triple',
    displayName: 'Triple / Family Room',
    occupancyDescription: 'Triple Occupancy (3 Guests / Family)',
    resident: {
      rackRate: { bb: 11136, hb: 14616, fb: 18096 },
      discount5: { bb: 10580, hb: 13885, fb: 17190 },
      discount10: { bb: 10025, hb: 13155, fb: 16290 },
      discount15: { bb: 9465, hb: 12425, fb: 15385 },
    },
    nonResident: {
      bb: 160,
      hb: 190,
      fb: 220,
    },
  },
};

/**
 * Official Tsavo Inn Meals Rate in KSh
 */
export const OFFICIAL_MEAL_RATES = {
  breakfast: { name: 'Breakfast', priceKsh: 1000, priceFormatted: 'KSh 1,000' },
  lunch: { name: 'Lunch', priceKsh: 1565, priceFormatted: 'KSh 1,565' },
  dinner: { name: 'Dinner', priceKsh: 1565, priceFormatted: 'KSh 1,565' },
  tea: { name: 'Tea', priceKsh: 450, priceFormatted: 'KSh 450' },
};

export const BOARD_PLAN_LABELS: Record<BoardPlan, { name: string; subtitle: string }> = {
  bb: { name: 'Bed & Breakfast', subtitle: 'Includes hearty morning breakfast' },
  hb: { name: 'Half Board', subtitle: 'Includes breakfast plus lunch or dinner' },
  fb: { name: 'Full Board', subtitle: 'Includes breakfast, lunch and dinner' },
};
