
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Reservation,
  ReservationStatus
} from '../models/reservation';

export interface CreateReservationRequest {
  userId: number;
  eventId: number;
  seats: number;
}

export interface UpdateReservationRequest {
  seats: number;
  status: ReservationStatus;
}

export interface RemainingSeatsResponse {
  remainingSeats: number;
}

@Injectable({
  providedIn: 'root'
})
export class ReservationService {

  private apiUrl = 'http://localhost:8081/api/reservations';

  constructor(private http: HttpClient) {}

  getReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(this.apiUrl);
  }

  getReservationById(id: number): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.apiUrl}/${id}`);
  }

  addReservation(
    reservation: CreateReservationRequest
  ): Observable<Reservation> {
    return this.http.post<Reservation>(this.apiUrl, reservation);
  }

  updateReservation(
    id: number,
    reservation: UpdateReservationRequest
  ): Observable<Reservation> {
    return this.http.put<Reservation>(
      `${this.apiUrl}/${id}`,
      reservation
    );
  }

  deleteReservation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getRemainingSeats(eventId: number): Observable<RemainingSeatsResponse> {
    return this.http.get<RemainingSeatsResponse>(
      `${this.apiUrl}/event/${eventId}/remaining`
    );
  }
  getMyReservations(userId: number): Observable<Reservation[]> {
  return this.http.get<Reservation[]>(
    `${this.apiUrl}/user/${userId}`
  );
}

cancelReservation(id: number): Observable<any> {
  return this.http.put(`${this.apiUrl}/${id}/cancel`, {});
}
}
