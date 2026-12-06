
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ReservationService } from '../../services/reservation';
import {
  CreateReservationRequest,
  UpdateReservationRequest
} from '../../services/reservation';

import {
  Reservation,
  ReservationStatus
} from '../../models/reservation';

import { UserService } from '../../services/user';
import { User } from '../../models/user';

import { EventService } from '../../services/event';
import { EventItem } from '../../models/event';

import { ReservationActionsComponent } from './reservation-actions';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReservationActionsComponent
  ],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class ReservationComponent implements OnInit {

  reservations: Reservation[] = [];
  users: User[] = [];
  events: EventItem[] = [];

  reservation = {
    userId: 0,
    eventId: 0,
    seats: 1,
    status: 'PENDING' as ReservationStatus
  };

  editingId: number | null = null;
  searchTerm = '';
  remainingSeats: number | null = null;

  loading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private reservationService: ReservationService,
    private userService: UserService,
    private eventService: EventService
  ) {}

  ngOnInit(): void {
    this.loadReservations();
    this.loadUsers();
    this.loadEvents();
  }

  loadReservations(): void {
    this.loading = true;

    this.reservationService.getReservations().subscribe({
      next: data => {
        this.reservations = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Impossible de charger les réservations.';
        this.loading = false;
      }
    });
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: data => this.users = data,
      error: () => this.errorMessage = 'Impossible de charger les utilisateurs.'
    });
  }

  loadEvents(): void {
    this.eventService.getEvents().subscribe({
      next: data => this.events = data,
      error: () => this.errorMessage = 'Impossible de charger les événements.'
    });
  }

  onEventChange(): void {
    this.remainingSeats = null;

    if (!this.reservation.eventId) return;

    this.reservationService.getRemainingSeats(this.reservation.eventId).subscribe({
      next: data => this.remainingSeats = data.remainingSeats,
      error: () => this.remainingSeats = null
    });
  }

  saveReservation(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (
      !this.reservation.userId ||
      !this.reservation.eventId ||
      this.reservation.seats < 1
    ) {
      this.errorMessage = 'Veuillez remplir tous les champs correctement.';
      return;
    }

    if (
      this.remainingSeats !== null &&
      this.editingId === null &&
      this.reservation.seats > this.remainingSeats
    ) {
      this.errorMessage = 'Le nombre de places demandé est indisponible.';
      return;
    }

    if (this.editingId === null) {
      const request: CreateReservationRequest = {
        userId: this.reservation.userId,
        eventId: this.reservation.eventId,
        seats: this.reservation.seats
      };

      this.reservationService.addReservation(request).subscribe({
        next: () => {
          this.successMessage = 'Réservation ajoutée avec succès.';
          this.resetForm();
          this.loadReservations();
        },
        error: error => {
          this.errorMessage = error.error?.message || 'Erreur lors de l’ajout.';
        }
      });
    } else {
      const request: UpdateReservationRequest = {
        seats: this.reservation.seats,
        status: this.reservation.status
      };

      this.reservationService.updateReservation(this.editingId, request).subscribe({
        next: () => {
          this.successMessage = 'Réservation modifiée avec succès.';
          this.resetForm();
          this.loadReservations();
        },
        error: error => {
          this.errorMessage = error.error?.message || 'Erreur lors de la modification.';
        }
      });
    }
  }

  editReservation(item: Reservation): void {
    this.editingId = item.id!;
    this.reservation = {
      userId: item.user.id!,
      eventId: item.event.id!,
      seats: item.seats,
      status: item.status
    };

    this.onEventChange();
    this.errorMessage = '';
    this.successMessage = '';
  }

  deleteReservation(id: number): void {
    if (!confirm('Voulez-vous vraiment supprimer cette réservation ?')) return;

    this.reservationService.deleteReservation(id).subscribe({
      next: () => {
        this.successMessage = 'Réservation supprimée avec succès.';
        this.loadReservations();

        if (this.editingId === id) this.resetForm();
      },
      error: () => this.errorMessage = 'Erreur lors de la suppression.'
    });
  }

  resetForm(): void {
    this.editingId = null;
    this.reservation = {
      userId: 0,
      eventId: 0,
      seats: 1,
      status: 'PENDING'
    };
    this.remainingSeats = null;
  }

  get filteredReservations(): Reservation[] {
    const term = this.searchTerm.toLowerCase().trim();

    if (!term) return this.reservations;

    return this.reservations.filter(item => {
      const userName =
        `${item.user?.firstName || ''} ${item.user?.lastName || ''}`.toLowerCase();

      const eventTitle = (item.event?.title || '').toLowerCase();

      return userName.includes(term) ||
        eventTitle.includes(term) ||
        item.status.toLowerCase().includes(term);
    });
  }
}
