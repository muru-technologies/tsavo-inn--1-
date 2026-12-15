import { Room, ROOMS, getRoomById } from '../data/rooms';

export interface AvailabilityRequest {
  roomId?: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  guests: number;
}

export interface AvailabilityResult {
  available: boolean;
  roomId?: string;
  roomName?: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  message: string;
  alternativeRooms?: Room[];
}

/**
 * Calculate difference in nights between two YYYY-MM-DD dates
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const inDate = new Date(checkIn);
  const outDate = new Date(checkOut);
  const diffMs = outDate.getTime() - inDate.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
}

/**
 * Format date for display (e.g. Oct 15, 2026)
 */
export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '';
  const [year, month, day] = dateStr.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Check room availability for given dates and guest count.
 * Designed to connect to a real backend API in the future via async promise.
 */
export async function checkRoomAvailability(
  req: AvailabilityRequest
): Promise<AvailabilityResult> {
  // Simulate network latency if needed for realistic feedback
  await new Promise((resolve) => setTimeout(resolve, 350));

  const nights = calculateNights(req.checkIn, req.checkOut);

  if (nights <= 0) {
    return {
      available: false,
      checkIn: req.checkIn,
      checkOut: req.checkOut,
      nights: 0,
      guests: req.guests,
      message: 'Check-out date must be at least one day after check-in date.',
    };
  }

  // Check against existing confirmed bookings in localStorage
  let isRoomBlocked = false;
  if (typeof window !== 'undefined' && req.roomId) {
    try {
      const stored = localStorage.getItem('tsavo_inn_bookings');
      if (stored) {
        const bookings = JSON.parse(stored);
        const reqIn = new Date(req.checkIn).getTime();
        const reqOut = new Date(req.checkOut).getTime();

        for (const b of bookings) {
          if ((b.roomId === req.roomId || (getRoomById(b.roomId) && getRoomById(b.roomId)?.id === getRoomById(req.roomId)?.id)) && b.status === 'confirmed') {
            const bIn = new Date(b.checkIn).getTime();
            const bOut = new Date(b.checkOut).getTime();
            // Overlapping dates
            if (reqIn < bOut && reqOut > bIn) {
              isRoomBlocked = true;
              break;
            }
          }
        }
      }
    } catch (e) {
      console.warn('Error reading stored bookings', e);
    }
  }

  const room = req.roomId ? getRoomById(req.roomId) : undefined;

  if (isRoomBlocked) {
    const alternativeRooms = ROOMS.filter(
      (r) => r.id !== room?.id && r.maxGuests >= req.guests
    );
    return {
      available: false,
      roomId: req.roomId,
      roomName: room ? room.name : 'Selected Room',
      checkIn: req.checkIn,
      checkOut: req.checkOut,
      nights,
      guests: req.guests,
      message: 'This room is unavailable for your selected dates.',
      alternativeRooms,
    };
  }

  return {
    available: true,
    roomId: req.roomId,
    roomName: room ? room.name : undefined,
    checkIn: req.checkIn,
    checkOut: req.checkOut,
    nights,
    guests: req.guests,
    message: 'Your selected room is available for your chosen dates.',
  };
}
