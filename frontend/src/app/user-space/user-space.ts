
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { EventService } from '../services/event';
import { EventItem } from '../models/event';
import { ReservationService } from '../services/reservation';

@Component({
  selector: 'app-user-space',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-space.html',
  styleUrl: './user-space.css'
})
export class UserSpaceComponent implements OnInit {

  events: EventItem[] = [];

  selectedEventId = 0;
  seats = 1;
  remainingSeats: number | null = null;

  loading = false;
  submitting = false;

  errorMessage = '';
  successMessage = '';

  constructor(
    private eventService: EventService,
    private reservationService: ReservationService
  ) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  // Charger les événements
  loadEvents(): void {
    this.loading = true;
    this.errorMessage = '';

    this.eventService.getEvents().subscribe({
      next: (data) => {
        this.events = data;
        this.loading = false;
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Erreur lors du chargement des événements.';
        this.loading = false;
      }
    });
  }

  // Titre de l'événement sélectionné
  getSelectedEventTitle(): string {
    const event = this.events.find(
      e => e.id === this.selectedEventId
    );

    return event?.title || '';
  }

  // Sélectionner un événement
  selectEvent(eventId: number): void {
    this.selectedEventId = eventId;
    this.seats = 1;
    this.remainingSeats = null;
    this.errorMessage = '';
    this.successMessage = '';
    this.submitting = true;

    this.reservationService.getRemainingSeats(eventId).subscribe({
      next: (response) => {
        this.remainingSeats = response.remainingSeats;
        this.submitting = false;
      },
      error: (error) => {
        console.error('Erreur places disponibles :', error);
        this.errorMessage = 'Impossible de vérifier les places disponibles.';
        this.submitting = false;
      }
    });
  }

  // Annuler
  cancelReservation(): void {
    this.selectedEventId = 0;
    this.seats = 1;
    this.remainingSeats = null;
    this.errorMessage = '';
    this.successMessage = '';
  }

  // Confirmer la réservation
  reserve(): void {
    this.errorMessage = '';
    this.successMessage = '';

    const userId = Number(sessionStorage.getItem('userId'));

    if (!userId) {
      this.errorMessage = 'Veuillez vous connecter.';
      return;
    }

    if (!this.selectedEventId) {
      this.errorMessage = 'Veuillez choisir un événement.';
      return;
    }

    if (!Number.isInteger(this.seats) || this.seats < 1) {
      this.errorMessage = 'Veuillez saisir un nombre de places valide.';
      return;
    }

    this.submitting = true;

    this.reservationService.getRemainingSeats(this.selectedEventId)
      .subscribe({
        next: (response) => {
          this.remainingSeats = response.remainingSeats;

          if (this.seats > response.remainingSeats) {
            this.errorMessage =
              `Il reste seulement ${response.remainingSeats} places disponibles.`;
            this.submitting = false;
            return;
          }

          this.reservationService.addReservation({
            userId: userId,
            eventId: this.selectedEventId,
            seats: this.seats
          }).subscribe({
            next: () => {
              this.successMessage =
                'Votre réservation a été effectuée avec succès !';

              this.selectedEventId = 0;
              this.seats = 1;
              this.remainingSeats = null;
              this.submitting = false;
            },
            error: (error) => {
              console.error('Erreur réservation :', error);
              this.errorMessage =
                error.error?.message || 'Erreur lors de la réservation.';
              this.submitting = false;
            }
          });
        },
        error: (error) => {
          console.error('Erreur vérification :', error);
          this.errorMessage =
            'Impossible de vérifier les places disponibles.';
          this.submitting = false;
        }
      });
  }

  // Déconnexion
  logout(): void {
    sessionStorage.removeItem('isUserLoggedIn');
    sessionStorage.removeItem('userId');
    window.location.href = '/login';
  }
}
