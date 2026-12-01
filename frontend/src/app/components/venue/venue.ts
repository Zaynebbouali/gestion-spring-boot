
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Venue } from '../../models/venue';
import { Category } from '../../models/category';

import { VenueService } from '../../services/venue';
import { CategoryService } from '../../services/category';

import { VenueCapacityPipe } from './venue-capacity.pipe';

@Component({
  selector: 'app-venue',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    VenueCapacityPipe
  ],
  templateUrl: './venue.html',
  styleUrl: './venue.css'
})
export class VenueComponent implements OnInit {

  venues: Venue[] = [];
  categories: Category[] = [];

  form: Venue = {
    name: '',
    city: '',
    capacity: 0,
    category: null
  };

  editingId: number | null = null;
  errorMessage = '';

  // Salle sélectionnée
  selectedVenue: Venue | null = null;

  // Recherche
  searchCity = '';
  searchCapacity: number | null = null;

  constructor(
    private venueService: VenueService,
    private categoryService: CategoryService
  ) {}

  // Initialisation
  ngOnInit(): void {
    this.loadVenues();

    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: () => {
        this.errorMessage =
          'Erreur lors du chargement des catégories';
      }
    });
  }

  // Charger les salles
  loadVenues(): void {
    this.venueService.getAll().subscribe({
      next: (data) => {
        this.venues = data;
      },
      error: () => {
        this.errorMessage =
          'Erreur lors du chargement des salles';
      }
    });
  }

  // Ajouter ou modifier une salle
  save(): void {

    if (!this.form.name || !this.form.name.trim()) {
      this.errorMessage =
        'Le nom de la salle est obligatoire';
      return;
    }

    if (!this.form.city || !this.form.city.trim()) {
      this.errorMessage =
        'La ville est obligatoire';
      return;
    }

    if (
      this.form.capacity === null ||
      this.form.capacity === undefined ||
      !Number.isInteger(Number(this.form.capacity)) ||
      Number(this.form.capacity) <= 0
    ) {
      this.errorMessage =
        'La capacité doit être un nombre entier supérieur à 0';
      return;
    }

    if (!this.form.category) {
      this.errorMessage =
        'Veuillez sélectionner une catégorie';
      return;
    }

    this.errorMessage = '';

    const request = this.editingId
      ? this.venueService.update(this.editingId, this.form)
      : this.venueService.create(this.form);

    request.subscribe({
      next: () => {
        this.resetForm();
        this.loadVenues();
      },
      error: () => {
        this.errorMessage =
          "Erreur lors de l'enregistrement";
      }
    });
  }

  // Modifier une salle
  edit(venue: Venue): void {
    this.form = { ...venue };
    this.editingId = venue.id ?? null;
  }

  // Supprimer une salle
  delete(id?: number): void {

    if (!id || !confirm('Supprimer cette salle ?')) {
      return;
    }

    this.venueService.delete(id).subscribe({
      next: () => {
        this.loadVenues();
      },
      error: () => {
        this.errorMessage =
          'Erreur lors de la suppression';
      }
    });
  }

  // Réinitialiser le formulaire
  resetForm(): void {

    this.form = {
      name: '',
      city: '',
      capacity: 0,
      category: null
    };

    this.editingId = null;
    this.errorMessage = '';
  }

  // Comparer les catégories
  compareCategory(c1?: Category, c2?: Category): boolean {
    return c1?.id === c2?.id;
  }

  // Rechercher par ville et capacité minimale
  searchVenues(): void {

    this.venueService.search(
      this.searchCity.trim(),
      this.searchCapacity ?? 0
    ).subscribe({
      next: (data) => {
        this.venues = data;
        this.errorMessage = '';
      },
      error: () => {
        this.errorMessage =
          'Erreur lors de la recherche des salles';
      }
    });
  }

  // Réinitialiser la recherche
  resetSearch(): void {
    this.searchCity = '';
    this.searchCapacity = null;
    this.loadVenues();
  }

  // Recevoir la salle sélectionnée depuis VenueItemComponent
  onVenueSelected(venue: Venue): void {
    this.selectedVenue = venue;
    console.log('Salle sélectionnée :', venue);
  }
}
