export type BookingStatus = 'confirmed' | 'pending' | 'cancelled';
export type SportType = 'futbol' | 'padel' | 'voley' | 'eventos';

export interface Booking {
  id: string;
  courtName: string;
  date: string; 
  time: string;
  status: BookingStatus;
}