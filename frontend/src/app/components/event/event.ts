
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { EventService } from '../../services/event';
import { CategoryService } from '../../services/category';
import { VenueService } from '../../services/venue';

import { Category } from '../../models/category';
import { Venue } from '../../models/venue';

import { EventActionsComponent } from './event-actions';
import { EventTitlePipe } from './event-title.pipe';
import { EventItem } from '../../models/event';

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
  venues: Venue[] = [];
  categories: Category[] = [];

  selectedVenueId: number | null = null;
  selectedCategoryId: number | null = null;

  event: EventItem = {
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    capacity: 1,
    venue: { id: 0 }
  };

  editingId: number | null = null;
  errorMessage = '';

  constructor(
    private eventService: EventService,
    private venueService: VenueService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadEvents();
    this.loadVenues();
    this.loadCategories();
  }

  loadEvents(): void {
    this.eventService.getEvents().subscribe({
      next: (data) => {
        this.events = data;
      },
      error: () => {
        this.errorMessage = 'Impossible de charger les événements.';
      }
    });
  }

  loadVenues(): void {
    this.venueService.getAll().subscribe({
      next: (data) => {
        this.venues = data;
      },
      error: (error) => {
        console.error('Erreur chargement venues:', error);
        this.errorMessage = 'Impossible de charger la liste des salles.';
      }
    });
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Erreur chargement categories:', error);
        this.errorMessage = 'Impossible de charger la liste des catégories.';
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
      this.selectedVenueId === null
    ) {
      this.errorMessage = 'Veuillez remplir les champs obligatoires et choisir une salle.';
      return;
    }

    if (new Date(this.event.endDate) <= new Date(this.event.startDate)) {
      this.errorMessage = 'La date de fin doit être après la date de début.';
      return;
    }

    const eventToSave: EventItem = {
      ...this.event,
      venue: { id: this.selectedVenueId },
      category: this.selectedCategoryId !== null
        ? { id: this.selectedCategoryId }
        : undefined,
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
        error: (error) => {
          console.error('Erreur modification event:', error);
          this.errorMessage = 'Erreur lors de la modification de l’événement.';
        }
      });

    } else {

      this.eventService.addEvent(eventToSave).subscribe({
        next: () => {
          this.loadEvents();
          this.resetForm();
        },
        error: (error) => {
          console.error('Erreur ajout event:', error);
          this.errorMessage = 'Erreur lors de l’ajout. Vérifiez les informations sélectionnées.';
        }
      });

    }
  }

  editEvent(item: EventItem): void {

    this.event = {
      ...item,
      startDate: item.startDate.substring(0, 16),
      endDate: item.endDate.substring(0, 16),
      venue: { id: item.venue.id },
      category: item.category ? { id: item.category.id } : undefined
    };

    this.selectedVenueId = item.venue.id;
    this.selectedCategoryId = item.category?.id ?? null;

    this.editingId = item.id ?? null;
    this.errorMessage = '';
  }

  deleteEvent(id: number | undefined): void {

    if (id === undefined) {
      return;
    }

    if (confirm('Voulez-vous vraiment supprimer cet événement ?')) {

      this.eventService.deleteEvent(id).subscribe({
        next: () => this.loadEvents(),
        error: (error) => {
          console.error('Erreur suppression event:', error);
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
      venue: { id: 0 }
    };

    this.selectedVenueId = null;
    this.selectedCategoryId = null;
    this.editingId = null;
    this.errorMessage = '';
  }
}
