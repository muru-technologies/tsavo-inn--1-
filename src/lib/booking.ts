import { Room, getRoomById } from '../data/rooms';
import { calculateNights } from './availability';
import { ResidencyType, BoardPlan, OFFICIAL_RATE_CARD, BOARD_PLAN_LABELS } from '../data/rates';

export interface GuestDetails {
  fullName: string;
  email: string;
  phone: string;
  guests: number;
  specialRequests?: string;
}

export interface Booking {
  reference: string;
  roomId: string;
  roomName: string;
  roomImage: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  residency: ResidencyType;
  boardPlan: BoardPlan;
  boardPlanName: string;
  pricePerNight: number;
  currency: 'KSh' | 'USD';
  formattedPricePerNight: string;
  total: number;
  formattedTotal: string;
  totalKsh: number;
  totalUsd: number;
  guest: GuestDetails;
  createdAt: string;
  status: 'confirmed' | 'cancelled';
}

export function generateBookingReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = 'TSV-';
  for (let i = 0; i < 6; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return ref;
}

export function saveBooking(booking: Booking): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = getStoredBookings();
    existing.unshift(booking);
    localStorage.setItem('tsavo_inn_bookings', JSON.stringify(existing));
    // Also save current active confirmation for the confirmation page
    sessionStorage.setItem('tsavo_latest_booking', JSON.stringify(booking));
  } catch (err) {
    console.error('Failed to save booking to localStorage', err);
  }
}

export function getLatestBooking(): Booking | null {
  if (typeof window === 'undefined') return null;
  try {
    const session = sessionStorage.getItem('tsavo_latest_booking');
    if (session) return JSON.parse(session);
    const stored = getStoredBookings();
    return stored.length > 0 ? stored[0] : null;
  } catch (err) {
    return null;
  }
}

export function getStoredBookings(): Booking[] {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem('tsavo_inn_bookings');
    return data ? JSON.parse(data) : [];
  } catch (err) {
    return [];
  }
}

export function getBookingByReference(ref: string): Booking | undefined {
  const all = getStoredBookings();
  return all.find((b) => b.reference === ref);
}

export function buildBookingObject(
  room: Room,
  checkIn: string,
  checkOut: string,
  guest: GuestDetails,
  residency: ResidencyType = 'resident',
  boardPlan: BoardPlan = 'bb'
): Booking {
  const nights = calculateNights(checkIn, checkOut) || 1;
  const rateCat = OFFICIAL_RATE_CARD[room.rateCategory] || OFFICIAL_RATE_CARD.double;

  const residentRate = rateCat.resident.rackRate[boardPlan];
  const nonResidentRate = rateCat.nonResident[boardPlan];

  const isResident = residency === 'resident';
  const pricePerNight = isResident ? residentRate : nonResidentRate;
  const currency: 'KSh' | 'USD' = isResident ? 'KSh' : 'USD';
  const total = pricePerNight * nights;

  const totalKsh = residentRate * nights;
  const totalUsd = nonResidentRate * nights;

  const formattedPricePerNight = isResident
    ? `KSh ${residentRate.toLocaleString()}`
    : `$${nonResidentRate} USD`;

  const formattedTotal = isResident
    ? `KSh ${total.toLocaleString()}`
    : `$${total} USD`;

  const boardPlanName = BOARD_PLAN_LABELS[boardPlan]?.name || 'Bed & Breakfast';

  return {
    reference: generateBookingReference(),
    roomId: room.id,
    roomName: room.name,
    roomImage: room.images[0],
    checkIn,
    checkOut,
    nights,
    guests: guest.guests,
    residency,
    boardPlan,
    boardPlanName,
    pricePerNight,
    currency,
    formattedPricePerNight,
    total,
    formattedTotal,
    totalKsh,
    totalUsd,
    guest,
    createdAt: new Date().toISOString(),
    status: 'confirmed',
  };
}
