export type BookingStatus = 'confirmed' | 'pending' | 'cancelled';
export type SportType = 'futbol' | 'padel' | 'voley' | 'eventos';

export interface Booking {
  id: string;
  courtName: string;
  sportType: SportType;
  date: string; 
  time: string;
  price: number;
  status: BookingStatus;
  location: string;
}