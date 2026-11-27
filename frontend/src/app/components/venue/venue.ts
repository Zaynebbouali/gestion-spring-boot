
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Venue } from '../../models/venue';
import { Category } from '../../models/category';
import { VenueService } from '../../services/venue';
import { CategoryService } from '../../services/category';

@Component({
  selector: 'app-venue',
  imports: [FormsModule],
  templateUrl: './venue.html',
  styleUrl: './venue.css',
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

  constructor(
    private venueService: VenueService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadVenues();

    this.categoryService.getAll().subscribe({
      next: (data) => this.categories = data,
      error: () => this.errorMessage = 'Erreur lors du chargement des catégories'
    });
  }

  loadVenues(): void {
    this.venueService.getAll().subscribe({
      next: (data) => this.venues = data,
      error: () => this.errorMessage = 'Erreur lors du chargement'
    });
  }

  save(): void {

    if (
      !this.form.name.trim() ||
      !this.form.city.trim() ||
      this.form.capacity <= 0
    ) {
      this.errorMessage = 'Nom, ville et capacité (> 0) obligatoires';
      return;
    }

    const request = this.editingId
      ? this.venueService.update(this.editingId, this.form)
      : this.venueService.create(this.form);

    request.subscribe({
      next: () => {
        this.resetForm();
        this.loadVenues();
      },
      error: () => {
        this.errorMessage = "Erreur lors de l'enregistrement";
      }
    });
  }

  edit(venue: Venue): void {
    this.form = { ...venue };
    this.editingId = venue.id ?? null;
  }

  delete(id?: number): void {

    if (!id || !confirm('Supprimer ce lieu ?')) {
      return;
    }

    this.venueService.delete(id).subscribe({
      next: () => this.loadVenues(),
      error: () => this.errorMessage = 'Erreur lors de la suppression'
    });
  }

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

  compareCategory(c1?: Category, c2?: Category): boolean {
    return c1?.id === c2?.id;
  }
}
