
import { User } from './user';
import { EventItem } from './event';

export type ReservationStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

export interface Reservation {
  id?: number;
  reservationDate?: string;
  seats: number;
  status: ReservationStatus;
  user: User;
  event: EventItem;
}
