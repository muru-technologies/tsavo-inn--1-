import { Room, getRoomById } from '../data/rooms';
import { calculateNights } from './availability';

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
  pricePerNight: number;
  total: number;
  currency: string;
  totalKsh: number;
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
  guest: GuestDetails
): Booking {
  const nights = calculateNights(checkIn, checkOut) || 1;
  const total = room.price * nights;
  const totalKsh = room.priceKsh * nights;

  return {
    reference: generateBookingReference(),
    roomId: room.id,
    roomName: room.name,
    roomImage: room.images[0],
    checkIn,
    checkOut,
    nights,
    guests: guest.guests,
    pricePerNight: room.price,
    total,
    currency: 'USD',
    totalKsh,
    guest,
    createdAt: new Date().toISOString(),
    status: 'confirmed',
  };
}
