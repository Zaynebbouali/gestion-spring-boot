
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReservationService } from '../services/reservation';
import { Reservation } from '../models/reservation';

@Component({
  selector: 'app-my-reservations',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './my-reservations.html',
  styleUrl: './my-reservations.css'
})
export class MyReservationsComponent implements OnInit {

  reservations: Reservation[] = [];
  errorMessage = '';
  successMessage = '';
  loading = true;

  constructor(private reservationService: ReservationService) {}

  ngOnInit(): void {
    this.loadReservations();
  }

  loadReservations(): void {
    const userId = Number(sessionStorage.getItem('userId'));

    if (!userId) {
      this.errorMessage = 'Utilisateur non connecté.';
      this.loading = false;
      return;
    }

    this.loading = true;

    this.reservationService.getMyReservations(userId).subscribe({
      next: (data) => {
        this.reservations = data;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Erreur lors du chargement des réservations.';
        this.loading = false;
      }
    });
  }

  cancelReservation(id: number): void {
    if (!confirm('Voulez-vous vraiment annuler cette réservation ?')) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';

    this.reservationService.cancelReservation(id).subscribe({
      next: () => {
        this.successMessage = 'Réservation annulée avec succès.';
        this.loadReservations();
      },
      error: () => {
        this.errorMessage = 'Impossible d’annuler la réservation.';
      }
    });
  }
}
