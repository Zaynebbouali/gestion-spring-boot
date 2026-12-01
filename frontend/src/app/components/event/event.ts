
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EventService, EventItem } from '../../services/event';
import { EventActionsComponent } from './event-actions';
import { EventTitlePipe } from './event-title.pipe';

@Component({
  selector: 'app-event',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    EventActionsComponent,
    EventTitlePipe
  ],
  templateUrl: './event.html',
  styleUrl: './event.css'
})
export class EventComponent implements OnInit {

  events: EventItem[] = [];

  event: EventItem = {
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    capacity: 1,
    venue: { id: 0 },
    category: { id: 0 }
  };

  editingId: number | null = null;
  errorMessage = '';

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(): void {
    this.eventService.getEvents().subscribe({
      next: (data) => {
        this.events = data;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage = 'Impossible de charger les événements.';
      }
    });
  }

  saveEvent(): void {

    this.errorMessage = '';

    if (
      !this.event.title.trim() ||
      !this.event.startDate ||
      !this.event.endDate ||
      this.event.capacity <= 0 ||
      this.event.venue.id <= 0
    ) {
      this.errorMessage = 'Veuillez remplir les champs obligatoires.';
      return;
    }

    if (new Date(this.event.endDate) <= new Date(this.event.startDate)) {
      this.errorMessage = 'La date de fin doit être après la date de début.';
      return;
    }

    const eventToSave: EventItem = {
      ...this.event,
      startDate: this.event.startDate.length === 16
        ? this.event.startDate + ':00'
        : this.event.startDate,
      endDate: this.event.endDate.length === 16
        ? this.event.endDate + ':00'
        : this.event.endDate
    };

    if (this.editingId !== null) {

      this.eventService.updateEvent(this.editingId, eventToSave).subscribe({
        next: () => {
          this.loadEvents();
          this.resetForm();
        },
        error: () => {
          this.errorMessage = 'Erreur lors de la modification.';
        }
      });

    } else {

      this.eventService.addEvent(eventToSave).subscribe({
        next: () => {
          this.loadEvents();
          this.resetForm();
        },
        error: () => {
          this.errorMessage = 'Erreur lors de l’ajout. Vérifiez les données.';
        }
      });

    }
  }

  editEvent(event: EventItem): void {

    this.event = {
      ...event,
      startDate: event.startDate.substring(0, 16),
      endDate: event.endDate.substring(0, 16),
      venue: { id: event.venue.id },
      category: event.category ? { id: event.category.id } : { id: 0 }
    };

    this.editingId = event.id ?? null;
    this.errorMessage = '';
  }

  deleteEvent(id: number | undefined): void {

    if (id === undefined) {
      return;
    }

    if (confirm('Voulez-vous vraiment supprimer cet événement ?')) {

      this.eventService.deleteEvent(id).subscribe({
        next: () => this.loadEvents(),
        error: () => {
          this.errorMessage = 'Erreur lors de la suppression.';
        }
      });

    }
  }

  resetForm(): void {

    this.event = {
      title: '',
      description: '',
      startDate: '',
      endDate: '',
      capacity: 1,
      venue: { id: 0 },
      category: { id: 0 }
    };

    this.editingId = null;
    this.errorMessage = '';
  }
}
